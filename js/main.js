// ===== Theme =====
const themeKey = 'blog-theme';

function getTheme() {
  return localStorage.getItem(themeKey) || 'light';
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(themeKey, theme);
  const btn = document.querySelector('.theme-toggle');
  if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  setTheme(next);
}

// ===== URL helpers =====
function getParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

// ===== Reading Time =====
function readingTime(html) {
  const div = document.createElement('div');
  div.innerHTML = html;
  const text = div.textContent || '';
  const words = text.trim().split(/\s+/).length;
  const mins = Math.max(1, Math.round(words / 300));
  return mins;
}

function wordCount(html) {
  const div = document.createElement('div');
  div.innerHTML = html;
  const text = div.textContent || '';
  return text.trim().length;
}

// ===== Reading Progress Bar =====
function initReadingProgress() {
  const bar = document.querySelector('.reading-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = Math.min(progress, 100) + '%';
  }, { passive: true });
}

// ===== Scroll Animations (Intersection Observer) =====
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ===== Back to Top =====
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  const toggle = () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', toggle, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  toggle();
}

// ===== Table of Contents =====
function generateTOC() {
  const container = document.querySelector('.toc-sidebar nav');
  if (!container) return;

  const headings = document.querySelectorAll('.post-body h2, .post-body h3');
  if (headings.length < 2) {
    document.querySelector('.toc-sidebar').style.display = 'none';
    return;
  }

  headings.forEach((h, i) => {
    const id = 'section-' + i;
    h.id = id;
    const a = document.createElement('a');
    a.href = '#' + id;
    a.textContent = h.textContent;
    if (h.tagName === 'H3') a.classList.add('toc-h3');
    container.appendChild(a);
  });

  // Highlight active TOC item on scroll
  const tocLinks = container.querySelectorAll('a');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        tocLinks.forEach(a => a.classList.remove('active'));
        const link = container.querySelector(`a[href="#${entry.target.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  }, { rootMargin: '-10% 0px -80% 0px', threshold: 0 });

  headings.forEach(h => observer.observe(h));
}

// ===== Code Copy Buttons =====
function initCodeCopy() {
  document.querySelectorAll('.post-body pre').forEach(pre => {
    // Skip if already wrapped
    if (pre.parentElement.classList.contains('code-block-wrapper')) return;

    const code = pre.querySelector('code');
    const lang = code && code.className
      ? code.className.replace('language-', '').replace('lang-', '')
      : '';

    // Extract text from code element
    let codeText = '';
    if (code) {
      codeText = code.textContent || code.innerText || '';
    } else {
      codeText = pre.textContent || pre.innerText || '';
    }

    const wrapper = document.createElement('div');
    wrapper.className = 'code-block-wrapper';

    if (lang) {
      const langLabel = document.createElement('span');
      langLabel.className = 'code-lang';
      langLabel.textContent = lang;
      wrapper.appendChild(langLabel);
    }

    const copyBtn = document.createElement('button');
    copyBtn.className = 'copy-btn';
    copyBtn.textContent = '📋 复制';
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(codeText).then(() => {
        copyBtn.textContent = '✓ 已复制';
        copyBtn.classList.add('copied');
        setTimeout(() => {
          copyBtn.textContent = '📋 复制';
          copyBtn.classList.remove('copied');
        }, 2000);
      });
    });

    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(copyBtn);
    wrapper.appendChild(pre);
  });
}

// ===== Post List (index.html) =====
function renderPostList() {
  const container = document.querySelector('.post-list');
  if (!container) return;

  const searchInput = document.querySelector('.search-input');
  const tagsFilter = document.querySelector('.tags-filter');

  let activeTag = null;
  let searchTerm = '';

  function render() {
    let filtered = [...posts];

    // Featured: first post is always featured
    const featured = filtered.length > 0 ? filtered[0] : null;

    if (activeTag) {
      filtered = filtered.filter(p => p.tags.includes(activeTag));
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(term) ||
        p.excerpt.toLowerCase().includes(term) ||
        p.tags.some(t => t.toLowerCase().includes(term))
      );
    }

    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

    if (filtered.length === 0) {
      container.innerHTML = '<div class="no-results"><span class="no-results-icon">🔍</span>没有找到匹配的文章</div>';
      return;
    }

    container.innerHTML = filtered.map((p, i) => {
      const isFeatured = featured && p.id === featured.id && !activeTag && !searchTerm;
      const mins = readingTime(p.content);
      return `
        <article class="post-card fade-in ${isFeatured ? 'featured' : ''}" onclick="location.href='post.html?id=${p.id}'" style="transition-delay: ${i * 0.05}s">
          ${isFeatured ? '<span class="featured-badge">★ 精选</span>' : ''}
          <div class="post-meta">
            <span>${p.date}</span>
            <span class="meta-sep"></span>
            <span>${mins} 分钟阅读</span>
          </div>
          <h2 class="post-title"><a href="post.html?id=${p.id}">${p.title}</a></h2>
          <p class="post-excerpt">${p.excerpt}</p>
          <div class="post-tags">
            ${p.tags.map(t => `<span>${t}</span>`).join('')}
          </div>
        </article>
      `;
    }).join('');

    requestAnimationFrame(() => initScrollAnimations());
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value.trim();
      render();
    });
  }

  if (tagsFilter) {
    tagsFilter.innerHTML = allTags.map(t =>
      `<button class="tag-btn" data-tag="${t}">${t}</button>`
    ).join('');

    tagsFilter.addEventListener('click', (e) => {
      if (!e.target.classList.contains('tag-btn')) return;
      const tag = e.target.dataset.tag;
      if (activeTag === tag) {
        activeTag = null;
        e.target.classList.remove('active');
      } else {
        activeTag = tag;
        document.querySelectorAll('.tag-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
      }
      render();
    });
  }

  render();
}

// ===== Post Detail (post.html) =====
function renderPostDetail() {
  const container = document.querySelector('.post-detail');
  if (!container) return;

  const id = parseInt(getParam('id'));
  const post = posts.find(p => p.id === id);

  if (!post) {
    container.innerHTML = '<div class="no-results"><span class="no-results-icon">📄</span>文章不存在</div>';
    return;
  }

  const mins = readingTime(post.content);
  const chars = wordCount(post.content);
  document.title = post.title + ' - 个人博客';

  container.innerHTML = `
    <a href="index.html" class="back-link">← 返回首页</a>
    <div class="post-header">
      <div class="post-meta-top">
        <span>${post.date}</span>
        <span class="meta-dot"></span>
        <span>${mins} 分钟阅读</span>
        <span class="meta-dot"></span>
        <span>${chars.toLocaleString()} 字</span>
      </div>
      <h1 class="post-title">${post.title}</h1>
      <div class="post-tags">
        ${post.tags.map(t => `<span>${t}</span>`).join('')}
      </div>
    </div>
    <div class="post-body">${post.content}</div>
  `;

  initCodeCopy();
  generateTOC();

  // Animate post body elements
  document.querySelectorAll('.post-body h2, .post-body h3, .post-body p, .post-body pre, .post-body ul, .post-body ol, .post-body blockquote, .code-block-wrapper').forEach((el, i) => {
    el.classList.add('fade-in');
    el.style.transitionDelay = (i * 0.04) + 's';
  });
  requestAnimationFrame(() => initScrollAnimations());
}

// ===== Hero Stats =====
function initHeroStats() {
  const postsEl = document.getElementById('hero-post-count');
  const tagsEl = document.getElementById('hero-tag-count');
  const wordsEl = document.getElementById('hero-word-count');

  if (postsEl) postsEl.textContent = posts.length;
  if (tagsEl) tagsEl.textContent = allTags.length;
  if (wordsEl) {
    const total = posts.reduce((sum, p) => sum + wordCount(p.content), 0);
    wordsEl.textContent = (total / 1000).toFixed(1) + 'k';
  }
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  setTheme(getTheme());

  const toggleBtn = document.querySelector('.theme-toggle');
  if (toggleBtn) toggleBtn.addEventListener('click', toggleTheme);

  initReadingProgress();
  initBackToTop();
  initHeroStats();
  renderPostList();
  renderPostDetail();

  // Highlight active nav
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
});

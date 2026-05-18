const posts = [
  {
    id: 1,
    title: "开始我的博客之旅",
    date: "2026-05-15",
    tags: ["随笔", "个人"],
    excerpt: "这是我博客的第一篇文章，记录了我决定开始写作的初衷和对未来的期望。",
    content: `
<p>从很久以前就想拥有一个属于自己的博客网站，今天终于动手把它做出来了。</p>

<h2>为什么要写博客？</h2>

<p>写作是最好的思考方式。当你把想法写下来的时候，你不得不去梳理那些模糊的概念，把零散的思绪组织成有逻辑的文字。这个过程本身就是一种深度学习。</p>

<p>另外，博客也是一个很好的知识库。工作中遇到的问题、学到的技巧、读过的书，都可以记录在这里。时间久了，这些积累会变成一笔宝贵的财富。</p>

<h2>这个博客的搭建过程</h2>

<p>我选择了纯静态方案：HTML + CSS + JavaScript，没有任何框架和构建工具。这样的好处是：</p>

<ul>
  <li>部署简单，随便一个静态服务器就能跑</li>
  <li>加载速度快，没有冗余代码</li>
  <li>完全可控，每一行代码都是自己写的</li>
</ul>

<p>虽然功能比不上 WordPress 或 Hexo 那样丰富，但对于一个个人博客来说，简洁高效就足够了。</p>

<h2>接下来的计划</h2>

<p>我会在这里分享技术文章、读书笔记、以及一些生活感悟。希望能保持每周至少一篇的更新频率。</p>

<blockquote>种一棵树最好的时间是十年前，其次是现在。</blockquote>
    `
  },
  {
    id: 2,
    title: "JavaScript 异步编程详解",
    date: "2026-05-10",
    tags: ["JavaScript", "技术"],
    excerpt: "从回调函数到 Promise 再到 async/await，深入理解 JavaScript 的异步编程演进。",
    content: `
<p>JavaScript 的异步编程模型经历了从回调地狱到 async/await 的优雅演进。这篇文章梳理这个过程中的关键概念。</p>

<h2>回调函数时代</h2>

<p>早期的 Node.js 大量使用回调函数处理异步操作：</p>

<pre><code>fs.readFile('file.txt', (err, data) => {
  if (err) throw err;
  console.log(data);
});</code></pre>

<p>回调函数的问题是当多个异步操作需要串行执行时，代码会形成"回调地狱"——层层嵌套，可读性极差。</p>

<h2>Promise</h2>

<p>Promise 提供了一种更优雅的方式来处理异步操作，它有三种状态：pending、fulfilled、rejected。</p>

<pre><code>fetch('/api/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));</code></pre>

<p>Promise 最大的改进是解决了回调地狱的问题，通过链式调用实现扁平化的异步流程控制。</p>

<h2>async/await</h2>

<p>async/await 是基于 Promise 的语法糖，让异步代码看起来像同步代码：</p>

<pre><code>async function fetchData() {
  try {
    const response = await fetch('/api/data');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
  }
}</code></pre>

<p>这让代码的可读性和可维护性都大幅提升。</p>

<h2>事件循环</h2>

<p>理解 JavaScript 的异步编程，离不开对事件循环的理解。JavaScript 是单线程的，通过事件循环机制来处理异步任务。宏任务和微任务的执行顺序是面试中的高频考点。</p>
    `
  },
  {
    id: 3,
    title: "CSS Grid 布局完全指南",
    date: "2026-05-05",
    tags: ["CSS", "技术"],
    excerpt: "CSS Grid 是二维布局的利器，本文通过实例讲解 Grid 的核心概念和常用模式。",
    content: `
<p>CSS Grid Layout 是目前最强大的 CSS 布局方案，专为二维布局设计。</p>

<h2>基本概念</h2>

<p>Grid 布局由容器和项目两部分组成。在容器上设置 <code>display: grid</code> 即可启用。</p>

<pre><code>.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto;
  gap: 20px;
}</code></pre>

<h2>常用布局模式</h2>

<h3>圣杯布局</h3>

<pre><code>.layout {
  display: grid;
  grid-template-columns: 200px 1fr 200px;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}</code></pre>

<h3>自适应卡片网格</h3>

<pre><code>.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
}</code></pre>

<p><code>auto-fill</code> 配合 <code>minmax</code> 可以实现完全自适应的网格布局，无需任何媒体查询。</p>

<h2>Grid vs Flexbox</h2>

<p>简单来说：Flexbox 适合一维布局，Grid 适合二维布局。实际开发中两者经常配合使用。</p>
    `
  },
  {
    id: 4,
    title: "读《代码整洁之道》有感",
    date: "2026-04-28",
    tags: ["读书笔记", "编程"],
    excerpt: "最近重读了 Bob 大叔的经典著作，对代码质量有了更深的理解。",
    content: `
<p>《代码整洁之道》（Clean Code）是 Robert C. Martin 的经典之作，虽然首次出版距今已有多年，但其中讨论的原则至今仍然适用。</p>

<h2>命名是一门艺术</h2>

<p>好的命名能够减少注释的需求。变量名应该回答：它为什么存在，它做什么事，它应该怎么用。如果一个名称需要注释来补充说明，那它就不是名副其实。</p>

<h2>函数应该做一件事</h2>

<p>函数应该短小精悍，只做一件事，并且把它做好。判断函数是否只做一件事的方法：看能否再拆出一个函数。</p>

<h2>注释是失败的补救</h2>

<p>与其花时间写注释解释糟糕的代码，不如花时间把代码写干净。当然，某些场景下注释仍然必要，比如法律信息、TODO 标记、复杂算法的意图说明。</p>

<h2>总结</h2>

<p>好的程序员写出人能看懂的代码，优秀的程序员写出人能轻松看懂的代码。写代码不仅是为了让机器执行，更是为了让人阅读。</p>
    `
  },
  {
    id: 5,
    title: "使用 Git 的十个好习惯",
    date: "2026-04-20",
    tags: ["工具", "Git"],
    excerpt: "总结日常使用 Git 的一些最佳实践，帮助团队协作更加顺畅。",
    content: `
<p>Git 是现代软件开发中不可或缺的工具，好的使用习惯能大幅提升效率。</p>

<h2>1. 提交信息要有意义</h2>
<p>好的提交信息应该说明"做了什么"和"为什么"，而不是"怎么做的"。</p>

<h2>2. 小步提交，频繁提交</h2>
<p>每次提交应该是一个逻辑上独立的变更，方便 review 和回滚。</p>

<h2>3. 合理使用分支</h2>
<p>功能开发在 feature 分支，修复在 fix 分支，保持主分支稳定。</p>

<h2>4. 提交前检查变更</h2>
<p>用 <code>git diff --staged</code> 检查暂存区，确保不会提交多余的改动。</p>

<h2>5. 善用 .gitignore</h2>
<p>避免将构建产物、依赖包、IDE 配置文件等提交到仓库。</p>

<h2>6. 不要在公共分支上 rebase</h2>
<p>已经推送的分支不要 rebase，这会破坏他人的工作基础。</p>

<h2>7. 合并前先拉取最新代码</h2>
<p>避免在过时的代码基础上合并，减少冲突。</p>

<h2>8. 解决冲突要细心</h2>
<p>不要盲目接受某一方的修改，要理解双方的代码意图。</p>

<h2>9. 善用 Git 别名</h2>
<p>配置常用命令的别名，减少打字量。</p>

<h2>10. 备份重要分支</h2>
<p>在危险操作前，创建一个备份分支保底。</p>
    `
  }
];

const allTags = [...new Set(posts.flatMap(p => p.tags))].sort();

// 示例博客文章数据
export const posts = [
  {
    id: 1,
    slug: 'getting-started-with-react',
    title: 'React 入门指南：从零开始构建现代 Web 应用',
    excerpt: '本文将带你从零开始学习 React，了解组件化开发、状态管理和 Hooks 的使用方法，帮助你快速上手现代前端开发。',
    content: `
      <p>React 是由 Facebook 开发的一个用于构建用户界面的 JavaScript 库。它采用组件化的开发方式，让我们能够构建可复用、可维护的 UI 组件。</p>

      <h2>为什么选择 React？</h2>
      <p>React 具有以下优势：</p>
      <ul>
        <li>组件化开发，代码可复用性强</li>
        <li>虚拟 DOM，性能优异</li>
        <li>单向数据流，代码更可预测</li>
        <li>丰富的生态系统</li>
      </ul>

      <h2>第一个 React 组件</h2>
      <p>让我们来创建一个简单的 React 组件：</p>
      <pre><code>function Welcome({ name }) {
  return <h1>Hello, {name}!</h1>;
}</code></pre>

      <blockquote>React 让复杂的 UI 开发变得简单而有趣。</blockquote>

      <h2>使用 Hooks</h2>
      <p>Hooks 是 React 16.8 引入的新特性，让你在函数组件中使用状态和其他 React 特性。</p>
      <pre><code>import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      点击了 {count} 次
    </button>
  );
}</code></pre>

      <p>通过本文的学习，你应该对 React 有了基本的了解。继续探索吧！</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
    category: '前端开发',
    tags: ['React', 'JavaScript', '入门教程'],
    author: {
      name: '张三',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    },
    publishedAt: '2024-12-15',
    readTime: '8 分钟',
  },
  {
    id: 2,
    slug: 'tailwind-css-best-practices',
    title: 'Tailwind CSS 最佳实践：打造美观响应式界面',
    excerpt: '深入了解 Tailwind CSS 的使用技巧，学习如何利用原子化 CSS 快速构建美观、响应式的现代网页界面。',
    content: `
      <p>Tailwind CSS 是一个功能类优先的 CSS 框架，它提供了低级别的工具类，让你可以直接在 HTML 中构建自定义设计。</p>

      <h2>Tailwind 的优势</h2>
      <p>使用 Tailwind CSS 有以下好处：</p>
      <ul>
        <li>无需离开 HTML 即可设计</li>
        <li>响应式设计变得简单</li>
        <li>构建速度快，体积小</li>
        <li>设计系统内置</li>
      </ul>

      <h2>响应式设计</h2>
      <p>Tailwind 让响应式设计变得非常简单：</p>
      <pre><code>&lt;div class="text-sm md:text-base lg:text-lg"&gt;
  响应式文字大小
&lt;/div&gt;</code></pre>

      <blockquote>好的设计应该是无形的，让用户专注于内容本身。</blockquote>

      <p>掌握 Tailwind CSS 将大大提高你的开发效率！</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&h=400&fit=crop',
    category: 'CSS',
    tags: ['Tailwind', 'CSS', '响应式设计'],
    author: {
      name: '李四',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    },
    publishedAt: '2024-12-10',
    readTime: '6 分钟',
  },
  {
    id: 3,
    slug: 'productivity-tips-for-developers',
    title: '提高开发效率的 10 个实用技巧',
    excerpt: '作为开发者，提高工作效率是我们永恒的追求。这篇文章分享了 10 个经过验证的技巧，帮助你更高效地编码。',
    content: `
      <p>在快节奏的开发环境中，效率就是一切。这里我分享一些个人实践中总结的效率提升技巧。</p>

      <h2>1. 掌握你的编辑器</h2>
      <p>熟练使用快捷键可以大大提高编码速度。花时间学习你常用编辑器的快捷键是值得的投资。</p>

      <h2>2. 使用代码片段</h2>
      <p>为常用的代码模式创建代码片段，避免重复输入。</p>

      <h2>3. 自动化重复任务</h2>
      <p>如果你发现自己在重复做某件事，考虑将其自动化。</p>

      <blockquote>时间是开发者最宝贵的资源，学会合理分配它。</blockquote>

      <h2>4. 保持专注</h2>
      <p>使用番茄工作法等技术来保持专注，避免频繁切换上下文。</p>

      <p>记住，效率不仅仅是关于速度，更是关于产出高质量的代码。</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop',
    category: '生产力',
    tags: ['效率', '开发技巧', '工作流'],
    author: {
      name: '张三',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    },
    publishedAt: '2024-12-05',
    readTime: '5 分钟',
  },
  {
    id: 4,
    slug: 'understanding-javascript-async',
    title: '深入理解 JavaScript 异步编程',
    excerpt: '从回调函数到 Promise，再到 async/await，全面解析 JavaScript 异步编程的演进历程和最佳实践。',
    content: `
      <p>JavaScript 的异步编程是前端开发中最重要的概念之一。让我们深入了解它的发展历程。</p>

      <h2>回调地狱</h2>
      <p>早期的 JavaScript 异步编程主要依赖回调函数，这导致了著名的"回调地狱"问题。</p>

      <h2>Promise 的出现</h2>
      <p>Promise 提供了更优雅的方式来处理异步操作：</p>
      <pre><code>fetch('/api/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));</code></pre>

      <h2>async/await</h2>
      <p>async/await 让异步代码看起来像同步代码：</p>
      <pre><code>async function fetchData() {
  try {
    const response = await fetch('/api/data');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}</code></pre>

      <blockquote>理解异步编程是成为优秀 JavaScript 开发者的必经之路。</blockquote>
    `,
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop',
    category: '前端开发',
    tags: ['JavaScript', '异步', 'Promise'],
    author: {
      name: '李四',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    },
    publishedAt: '2024-11-28',
    readTime: '10 分钟',
  },
  {
    id: 5,
    slug: 'design-system-fundamentals',
    title: '设计系统基础：构建一致的用户体验',
    excerpt: '了解设计系统的核心概念，学习如何建立颜色、排版和组件规范，打造统一的品牌视觉体验。',
    content: `
      <p>设计系统是一套完整的标准和组件库，用于构建一致的用户体验。</p>

      <h2>什么是设计系统？</h2>
      <p>设计系统包括：设计原则、视觉语言、组件库、文档规范等。</p>

      <h2>颜色系统</h2>
      <p>建立一套完整的颜色系统，包括主色、辅助色、中性色和语义色。</p>

      <h2>排版系统</h2>
      <p>定义字体、字号、行高和字重的使用规范。</p>

      <blockquote>一个好的设计系统应该是灵活而一致的。</blockquote>

      <p>投资设计系统将在长期内为团队节省大量时间。</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=400&fit=crop',
    category: '设计',
    tags: ['设计系统', 'UI/UX', '品牌'],
    author: {
      name: '王五',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    },
    publishedAt: '2024-11-20',
    readTime: '7 分钟',
  },
  {
    id: 6,
    slug: 'git-workflow-guide',
    title: 'Git 工作流完全指南',
    excerpt: '从基础命令到高级工作流，这篇文章将帮助你掌握 Git 版本控制的所有要点。',
    content: `
      <p>Git 是现代软件开发中不可或缺的工具。掌握 Git 可以大大提高团队协作效率。</p>

      <h2>基础命令</h2>
      <pre><code>git init
git add .
git commit -m "Initial commit"
git push origin main</code></pre>

      <h2>分支管理</h2>
      <p>使用分支来隔离开发工作，保持主分支的稳定性。</p>

      <h2>Git Flow</h2>
      <p>Git Flow 是一种流行的分支管理策略，定义了功能分支、发布分支和热修复分支的使用规范。</p>

      <blockquote>好的版本控制习惯是高效协作的基础。</blockquote>
    `,
    coverImage: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800&h=400&fit=crop',
    category: '工具',
    tags: ['Git', '版本控制', '协作'],
    author: {
      name: '张三',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    },
    publishedAt: '2024-11-15',
    readTime: '9 分钟',
  },
];

// 获取所有分类
export const categories = [...new Set(posts.map(post => post.category))];

// 获取所有标签
export const allTags = [...new Set(posts.flatMap(post => post.tags))];

// 获取特定文章
export function getPostBySlug(slug) {
  return posts.find(post => post.slug === slug);
}

// 获取相关文章
export function getRelatedPosts(currentPost, limit = 3) {
  return posts
    .filter(post =>
      post.id !== currentPost.id &&
      (post.category === currentPost.category ||
       post.tags.some(tag => currentPost.tags.includes(tag)))
    )
    .slice(0, limit);
}

// 按分类筛选文章
export function getPostsByCategory(category) {
  return posts.filter(post => post.category === category);
}

// 按标签筛选文章
export function getPostsByTag(tag) {
  return posts.filter(post => post.tags.includes(tag));
}

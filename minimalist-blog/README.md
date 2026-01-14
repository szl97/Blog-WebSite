# Minimalist Blog - 极简博客

一个采用极简主义设计风格的现代博客网站，使用 React + Tailwind CSS 构建。

## ✨ 设计特点

- **极简黑白配色**：纯粹的黑白灰色系，强调内容本身
- **优雅排版**：使用 Inter 和 Merriweather 字体组合
- **呼吸感布局**：大量留白，给予内容充足的呼吸空间
- **微妙动画**：淡入、滑入等轻量级动画效果
- **响应式设计**：完美适配各种设备尺寸

## 🎨 设计哲学

> "少即是多，Less is More."

这个博客遵循极简主义设计原则：
- 去除一切不必要的装饰
- 专注于内容的呈现
- 通过排版和留白创造视觉层次
- 高对比度确保可读性

## 🛠️ 技术栈

- **React 18** - 组件化开发
- **Tailwind CSS 3** - 实用优先的 CSS 框架
- **Vite** - 快速的构建工具
- **Google Fonts** - Inter & Merriweather

## 📦 安装和运行

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```
访问 http://localhost:5173

### 生产构建
```bash
npm run build
```

### 预览生产版本
```bash
npm run preview
```

## 📁 项目结构

```
minimalist-blog/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # 顶部导航（带滚动效果）
│   │   ├── Hero.jsx             # 英雄区域
│   │   ├── ArticleGrid.jsx      # 文章网格
│   │   ├── ArticleCard.jsx      # 文章卡片
│   │   ├── Newsletter.jsx       # 邮件订阅
│   │   └── Footer.jsx           # 页脚
│   ├── App.jsx                  # 主应用组件
│   ├── main.jsx                 # 应用入口
│   └── index.css                # 全局样式
├── index.html
├── tailwind.config.js           # Tailwind 配置
├── vite.config.js              # Vite 配置
└── package.json
```

## 🎯 功能特性

### 已实现
- ✅ 响应式导航栏（滚动时背景模糊效果）
- ✅ 精美的英雄区域
- ✅ 文章卡片网格布局
- ✅ 邮件订阅表单
- ✅ 页脚社交链接
- ✅ 平滑滚动动画
- ✅ 悬停交互效果

### 可扩展功能
- 文章详情页面
- 分类和标签系统
- 搜索功能
- 评论系统
- 深色模式切换
- 国际化支持

## 🎨 颜色系统

```css
主色调：
- 黑色：#0a0a0a
- 白色：#fafafa

灰度色阶：
- gray-50 ~ gray-900（9 个层级）
```

## 📱 响应式断点

- `sm`: 640px（小型设备）
- `md`: 768px（中型设备）
- `lg`: 1024px（大型设备）
- `xl`: 1280px（超大设备）

## 🚀 性能优化

- 使用 Vite 进行快速构建
- 按需加载 Google Fonts
- CSS 自动清理（通过 Tailwind）
- 图片懒加载（可扩展）

## 📝 自定义内容

### 修改文章数据
编辑 `src/components/ArticleGrid.jsx` 中的 `articles` 数组：

```javascript
const articles = [
  {
    id: 1,
    category: '分类',
    title: '文章标题',
    excerpt: '文章摘要...',
    date: '2024.01.15',
    readTime: '5 分钟',
    featured: true
  },
  // 更多文章...
]
```

### 修改品牌信息
- Logo：编辑 `Header.jsx` 和 `Footer.jsx`
- 标题和描述：编辑 `index.html` 的 meta 标签
- 社交链接：编辑 `Footer.jsx`

## 📄 许可

MIT License

---

**设计 & 开发**: Web Designer
**构建工具**: React + Vite + Tailwind CSS

Co-Authored-By: Agentrix <agentrix@agentrix.xmz.ai>

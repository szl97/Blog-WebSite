# 🚀 快速启动指南

## 第一次运行

### 1. 安装依赖
```bash
cd minimalist-blog
npm install
```

### 2. 启动开发服务器
```bash
npm run dev
```

### 3. 打开浏览器
访问终端中显示的地址，通常是：
```
http://localhost:5173
```

## 📋 两个博客网站对比

### Minimalist Blog（极简博客）
**设计风格**：
- ⚫️ **黑白配色**：纯粹的极简主义
- 📖 **阅读优先**：大量留白，专注内容
- ✨ **微妙动画**：优雅的淡入效果
- 🎯 **现代简约**：去除一切装饰

**适合场景**：
- 个人写作博客
- 技术文档网站
- 极简主义品牌
- 专业内容平台

**字体**：Inter（标题）+ Merriweather（正文）

---

### 对比另一个博客（如果有）
如果你之前创建了另一个博客，可以在这里对比两者的差异：

| 特性 | 极简博客 | 其他博客 |
|------|---------|---------|
| 配色 | 黑白灰 | ? |
| 风格 | 极简 | ? |
| 动画 | 微妙 | ? |
| 布局 | 网格 | ? |

## 🎨 核心设计元素

### 1. Header（导航栏）
- 固定在顶部
- 滚动时背景模糊
- 极简 Logo 设计
- 搜索按钮

### 2. Hero（英雄区）
- 大标题 "少即是多"
- 简洁的描述文案
- CTA 按钮组

### 3. Article Grid（文章网格）
- 3 列网格布局（响应式）
- 卡片悬停效果
- 分类和阅读时间标签
- 图片占位区域

### 4. Newsletter（订阅）
- 黑色背景反转
- 简洁的表单设计
- 隐私声明

### 5. Footer（页脚）
- 多列布局
- 社交图标
- 版权信息

## 💡 自定义建议

### 添加真实图片
替换 `ArticleCard.jsx` 中的图片占位符：
```jsx
<img
  src="/images/article-1.jpg"
  alt={article.title}
  className="w-full h-full object-cover"
/>
```

### 添加暗色模式
1. 在 `tailwind.config.js` 启用 `darkMode: 'class'`
2. 使用 `dark:` 前缀添加暗色样式
3. 添加主题切换按钮

### 集成真实数据
- 连接 CMS（如 Contentful、Strapi）
- 使用 Markdown 文件（如 MDX）
- 集成数据库（如 Firebase）

## 🔧 常用命令

```bash
# 开发
npm run dev

# 构建
npm run build

# 预览构建结果
npm run preview

# 安装新包
npm install <package-name>
```

## 📱 响应式测试

在浏览器开发者工具中测试不同设备：
- 手机（375px）
- 平板（768px）
- 笔记本（1024px）
- 桌面（1440px+）

## 🐛 常见问题

### 端口被占用
```bash
# 更改端口
npm run dev -- --port 3000
```

### 样式不生效
```bash
# 清除缓存重新构建
rm -rf node_modules .vite
npm install
npm run dev
```

## 📚 进一步学习

- [React 官方文档](https://react.dev)
- [Tailwind CSS 文档](https://tailwindcss.com)
- [Vite 文档](https://vitejs.dev)

---

祝你创建出色的极简博客！✨

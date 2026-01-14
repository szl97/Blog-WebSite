import ArticleCard from './ArticleCard'

const articles = [
  {
    id: 1,
    category: '设计',
    title: '极简主义的艺术',
    excerpt: '探索如何通过减法设计创造更有力量的作品，让每一个元素都发挥最大价值。',
    date: '2024.01.15',
    readTime: '5 分钟',
    featured: true
  },
  {
    id: 2,
    category: '思考',
    title: '数字时代的断舍离',
    excerpt: '在信息爆炸的今天，学会选择性接收信息，保持内心的平静与专注。',
    date: '2024.01.12',
    readTime: '8 分钟',
    featured: false
  },
  {
    id: 3,
    category: '生活',
    title: '简单生活的智慧',
    excerpt: '回归生活本质，用最简单的方式获得最大的幸福感和满足感。',
    date: '2024.01.10',
    readTime: '6 分钟',
    featured: false
  },
  {
    id: 4,
    category: '创作',
    title: '空白的力量',
    excerpt: '留白不是空虚，而是给予呼吸的空间。了解如何在设计中运用负空间。',
    date: '2024.01.08',
    readTime: '7 分钟',
    featured: false
  },
  {
    id: 5,
    category: '哲学',
    title: '道德经中的极简智慧',
    excerpt: '从古老的东方哲学中汲取极简主义的精神内核，大道至简。',
    date: '2024.01.05',
    readTime: '10 分钟',
    featured: false
  },
  {
    id: 6,
    category: '技术',
    title: '代码的优雅之道',
    excerpt: '优秀的代码就像诗歌，简洁而富有表现力，每一行都经过深思熟虑。',
    date: '2024.01.03',
    readTime: '9 分钟',
    featured: false
  }
]

export default function ArticleGrid() {
  return (
    <section id="articles" className="py-20 px-6 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-light mb-4 tracking-tight">
            最新文章
          </h2>
          <div className="w-12 h-[1px] bg-black"></div>
        </div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <ArticleCard
              key={article.id}
              article={article}
              index={index}
            />
          ))}
        </div>

        {/* Load More */}
        <div className="mt-16 text-center">
          <button className="px-8 py-3 border border-gray-300 hover:border-black hover:bg-white transition-all font-light tracking-wide">
            加载更多
          </button>
        </div>
      </div>
    </section>
  )
}

export default function ArticleCard({ article, index }) {
  return (
    <article
      className="group bg-white hover:shadow-lg transition-all duration-300 animate-slide-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image Placeholder */}
      <div className="aspect-[4/3] bg-gray-200 overflow-hidden">
        <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-300 group-hover:scale-105 transition-transform duration-500"></div>
      </div>

      {/* Content */}
      <div className="p-8">
        {/* Category & Meta */}
        <div className="flex items-center justify-between mb-4 text-xs tracking-wider uppercase text-gray-400">
          <span className="font-light">{article.category}</span>
          <span className="font-light">{article.readTime}</span>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-light mb-3 group-hover:text-gray-600 transition-colors leading-tight">
          {article.title}
        </h3>

        {/* Excerpt */}
        <p className="text-gray-600 font-light leading-relaxed mb-4 text-sm">
          {article.excerpt}
        </p>

        {/* Date & Read More */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <time className="text-xs text-gray-400 tracking-wide font-light">
            {article.date}
          </time>
          <a
            href="#"
            className="text-xs tracking-wider uppercase font-light hover:text-gray-500 transition-colors inline-flex items-center"
          >
            阅读
            <svg className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </article>
  )
}

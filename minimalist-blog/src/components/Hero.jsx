export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 animate-fade-in">
      <div className="container mx-auto max-w-4xl">
        {/* Featured Label */}
        <div className="mb-8">
          <span className="text-xs tracking-[0.3em] uppercase text-gray-400 font-light">
            精选文章
          </span>
        </div>

        {/* Main Heading */}
        <h2 className="text-5xl md:text-7xl font-light leading-tight mb-8 tracking-tight">
          少即是多，
          <br />
          <span className="italic font-serif font-light">Less is More.</span>
        </h2>

        {/* Description */}
        <p className="text-xl md:text-2xl text-gray-600 font-light leading-relaxed mb-12 max-w-2xl">
          在信息过载的时代，我们追求极简的设计哲学，
          专注于内容的本质，让每一个字都有意义。
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#articles"
            className="group inline-flex items-center justify-center px-8 py-4 bg-black text-white hover:bg-gray-800 transition-colors font-light tracking-wide"
          >
            开始阅读
            <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
          <a
            href="#newsletter"
            className="inline-flex items-center justify-center px-8 py-4 border border-gray-300 hover:border-black hover:bg-gray-50 transition-all font-light tracking-wide"
          >
            订阅更新
          </a>
        </div>
      </div>
    </section>
  )
}

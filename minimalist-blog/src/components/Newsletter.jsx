import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle newsletter subscription
    console.log('Subscribe:', email)
    setEmail('')
  }

  return (
    <section id="newsletter" className="py-24 px-6 bg-black text-white">
      <div className="container mx-auto max-w-4xl text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-light mb-6 tracking-tight">
          保持联系
        </h2>

        {/* Description */}
        <p className="text-gray-400 text-lg font-light leading-relaxed mb-12 max-w-2xl mx-auto">
          订阅我们的邮件列表，第一时间获取最新文章和独家内容。
          <br />
          我们承诺不会发送垃圾邮件，您的隐私将受到保护。
        </p>

        {/* Newsletter Form */}
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="输入您的邮箱地址"
              required
              className="flex-1 px-6 py-4 bg-white/5 border border-white/20 focus:border-white focus:outline-none transition-colors font-light text-white placeholder-gray-500"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-white text-black hover:bg-gray-200 transition-colors font-light tracking-wide whitespace-nowrap"
            >
              订阅
            </button>
          </div>
        </form>

        {/* Privacy Note */}
        <p className="mt-6 text-xs text-gray-500 font-light">
          订阅即表示您同意我们的{' '}
          <a href="#" className="underline hover:text-gray-400 transition-colors">
            隐私政策
          </a>
        </p>
      </div>
    </section>
  )
}

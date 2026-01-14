import { useState, useEffect } from 'react'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-md border-b border-gray-200'
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="group">
            <h1 className="text-2xl font-light tracking-tight">
              <span className="font-normal">M</span>
              <span className="text-gray-400 group-hover:text-black transition-colors">inimalist</span>
            </h1>
          </a>

          {/* Navigation */}
          <ul className="hidden md:flex items-center space-x-10 text-sm">
            <li>
              <a href="#" className="hover:text-gray-500 transition-colors font-light tracking-wide">
                文章
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-500 transition-colors font-light tracking-wide">
                关于
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-500 transition-colors font-light tracking-wide">
                联系
              </a>
            </li>
          </ul>

          {/* Search Icon */}
          <button
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="搜索"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  )
}

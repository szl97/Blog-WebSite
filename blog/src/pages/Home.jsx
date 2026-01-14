import { Link } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import PostCard from '../components/PostCard.jsx';
import { posts, categories } from '../data/posts.js';

export default function Home() {
  const featuredPost = posts[0];
  const latestPosts = posts.slice(1, 5);

  return (
    <div>
      {/* Hero Section */}
      <Hero />

      {/* Featured Post */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16" id="latest-posts">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">精选文章</h2>
            <p className="text-slate-600 mt-1">最新发布的优质内容</p>
          </div>
        </div>

        <PostCard post={featuredPost} featured />
      </section>

      {/* Latest Posts Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">最新文章</h2>
            <p className="text-slate-600 mt-1">探索更多精彩内容</p>
          </div>
          <Link
            to="/posts"
            className="text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1 transition-colors"
          >
            查看全部
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">探索分类</h2>
            <p className="text-slate-600">按主题浏览您感兴趣的内容</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => {
              const count = posts.filter(p => p.category === category).length;
              return (
                <Link
                  key={category}
                  to={`/posts?category=${encodeURIComponent(category)}`}
                  className="group p-6 bg-slate-50 rounded-xl hover:bg-indigo-50 transition-colors text-center"
                >
                  <div className="w-12 h-12 bg-indigo-100 group-hover:bg-indigo-200 rounded-lg flex items-center justify-center mx-auto mb-3 transition-colors">
                    <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {category}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">{count} 篇文章</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-full mb-6">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            订阅邮件通知
          </h2>
          <p className="text-white/80 mb-8 max-w-md mx-auto">
            第一时间获取最新文章推送，不错过任何精彩内容
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="输入您的邮箱"
              className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-white/90 transition-colors"
            >
              订阅
            </button>
          </form>
          <p className="text-white/60 text-sm mt-4">
            我们尊重您的隐私，不会发送垃圾邮件
          </p>
        </div>
      </section>
    </div>
  );
}

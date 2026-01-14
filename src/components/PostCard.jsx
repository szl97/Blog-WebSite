import { Link } from 'react-router-dom';

export default function PostCard({ post, featured = false }) {
  if (featured) {
    return (
      <article className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
        <Link to={`/post/${post.slug}`} className="block">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Image */}
            <div className="relative h-64 md:h-full overflow-hidden">
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <span className="absolute top-4 left-4 px-3 py-1 bg-indigo-600 text-white text-xs font-medium rounded-full">
                {post.category}
              </span>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                <span>&middot;</span>
                <span>{post.readTime}</span>
              </div>

              <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors line-clamp-2">
                {post.title}
              </h2>

              <p className="text-slate-600 mb-4 line-clamp-3">
                {post.excerpt}
              </p>

              <div className="flex items-center gap-3 mt-auto">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="text-sm font-medium text-slate-700">
                  {post.author.name}
                </span>
              </div>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
      <Link to={`/post/${post.slug}`} className="block">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 backdrop-blur-sm text-indigo-600 text-xs font-medium rounded-full">
            {post.category}
          </span>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
            <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            <span>&middot;</span>
            <span>{post.readTime}</span>
          </div>

          <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">
            {post.title}
          </h3>

          <p className="text-slate-600 text-sm mb-4 line-clamp-2">
            {post.excerpt}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Author */}
          <div className="flex items-center gap-2 pt-4 border-t border-slate-100">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="text-sm text-slate-700">
              {post.author.name}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

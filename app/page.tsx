import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'

export default function Home() {
  const posts = getAllPosts()

  return (
    <div>
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          欢迎来到我的博客
        </h1>
        <p className="text-lg text-gray-600">
          这里记录我的学习心得、技术总结和生活感悟。
        </p>
      </div>

      <div className="space-y-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">最新文章</h2>
        {posts.length === 0 ? (
          <p className="text-gray-500">还没有文章，快去写一篇吧！</p>
        ) : (
          posts.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-lg p-6 shadow-sm border hover:shadow-md transition-shadow"
            >
              <Link href={`/posts/${post.slug}`} className="block">
                <h3 className="text-xl font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>
              </Link>
              <time className="text-sm text-gray-500 mb-3 block">
                {post.date}
              </time>
              {post.description && (
                <p className="text-gray-600">{post.description}</p>
              )}
            </article>
          ))
        )}
      </div>
    </div>
  )
}

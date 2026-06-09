import type { Metadata } from 'next'
import BlogCard from '@/components/BlogCard'
import EmptyState from '@/components/EmptyState'
import { getBlogPosts } from '@/lib/cosmic'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Blog | My Content',
  description: 'Read the latest blog posts.',
}

export default async function BlogPage() {
  const posts = await getBlogPosts()

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900">Blog</h1>
        <p className="mt-3 text-lg text-gray-600">Insights, stories, and updates.</p>
      </header>

      {posts.length > 0 ? (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No blog posts yet"
          message="Check back soon for new content, or add posts in your Cosmic dashboard."
          emoji="📝"
        />
      )}
    </div>
  )
}
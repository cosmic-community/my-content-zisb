import Hero from '@/components/Hero'
import BlogCard from '@/components/BlogCard'
import PageCard from '@/components/PageCard'
import EmptyState from '@/components/EmptyState'
import Link from 'next/link'
import { getSiteSettings, getBlogPosts, getPages } from '@/lib/cosmic'

export const revalidate = 60

export default async function HomePage() {
  const [settings, posts, pages] = await Promise.all([
    getSiteSettings(),
    getBlogPosts(),
    getPages(),
  ])

  const recentPosts = posts.slice(0, 3)
  const featuredPages = pages.slice(0, 3)

  return (
    <>
      <Hero settings={settings} />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Latest Posts</h2>
            <p className="mt-2 text-gray-600">Fresh from the blog.</p>
          </div>
          <Link
            href="/blog"
            className="hidden text-sm font-semibold text-brand-600 hover:text-brand-700 sm:block"
          >
            View all →
          </Link>
        </div>

        {recentPosts.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {recentPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No blog posts yet"
            message="Add some blog posts in your Cosmic dashboard to see them here."
            emoji="📝"
          />
        )}
      </section>

      <section className="bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Explore Pages</h2>
              <p className="mt-2 text-gray-600">Learn more about us.</p>
            </div>
            <Link
              href="/pages"
              className="hidden text-sm font-semibold text-brand-600 hover:text-brand-700 sm:block"
            >
              View all →
            </Link>
          </div>

          {featuredPages.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {featuredPages.map((page) => (
                <PageCard key={page.id} page={page} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No pages yet"
              message="Add some pages in your Cosmic dashboard to see them here."
              emoji="📄"
            />
          )}
        </div>
      </section>
    </>
  )
}
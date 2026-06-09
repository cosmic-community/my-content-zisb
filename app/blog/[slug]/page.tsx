// app/blog/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getBlogPost, getMetafieldValue } from '@/lib/cosmic'

export const revalidate = 60

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post) {
    return { title: 'Post Not Found | My Content' }
  }

  const description =
    getMetafieldValue(post.metadata?.seo_description) ||
    getMetafieldValue(post.metadata?.excerpt) ||
    'Read this blog post.'

  return {
    title: `${post.title} | My Content`,
    description,
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post) {
    notFound()
  }

  const author = getMetafieldValue(post.metadata?.author)
  const publishDate = post.metadata?.publish_date
  const featuredImage = post.metadata?.featured_image
  const content = getMetafieldValue(post.metadata?.content)

  const formattedDate = publishDate
    ? new Date(publishDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : ''

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <Link
        href="/blog"
        className="mb-8 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
      >
        <span aria-hidden="true">←</span> Back to Blog
      </Link>

      <header className="mb-8">
        <h1 className="text-4xl font-extrabold leading-tight text-gray-900">{post.title}</h1>
        <div className="mt-4 flex items-center gap-3 text-sm text-gray-500">
          {formattedDate && <time>{formattedDate}</time>}
          {author && formattedDate && <span>•</span>}
          {author && <span>By {author}</span>}
        </div>
      </header>

      {featuredImage?.imgix_url && (
        <div className="mb-10 overflow-hidden rounded-xl">
          <img
            src={`${featuredImage.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
            alt={post.title}
            width={800}
            height={400}
            className="w-full object-cover"
          />
        </div>
      )}

      {content ? (
        <div
          className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-brand-600"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      ) : (
        <p className="text-gray-600">This post has no content yet.</p>
      )}
    </article>
  )
}
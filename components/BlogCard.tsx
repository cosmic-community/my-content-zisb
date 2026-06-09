import Link from 'next/link'
import type { BlogPost } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface BlogCardProps {
  post: BlogPost
}

export default function BlogCard({ post }: BlogCardProps) {
  if (!post) return null

  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const author = getMetafieldValue(post.metadata?.author)
  const publishDate = post.metadata?.publish_date
  const featuredImage = post.metadata?.featured_image

  const formattedDate = publishDate
    ? new Date(publishDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : ''

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-lg">
      <Link href={`/blog/${post.slug}`} className="block">
        {featuredImage?.imgix_url ? (
          <div className="aspect-[16/9] overflow-hidden bg-gray-100">
            <img
              src={`${featuredImage.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
              alt={post.title}
              width={400}
              height={225}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        ) : (
          <div className="flex aspect-[16/9] items-center justify-center bg-gradient-to-br from-brand-100 to-brand-200">
            <span className="text-4xl">📝</span>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs text-gray-500">
          {formattedDate && <time>{formattedDate}</time>}
          {author && formattedDate && <span>•</span>}
          {author && <span>{author}</span>}
        </div>

        <h3 className="mt-3 text-xl font-bold text-gray-900 transition-colors group-hover:text-brand-600">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>

        {excerpt && <p className="mt-2 flex-1 text-sm text-gray-600 line-clamp-3">{excerpt}</p>}

        <Link
          href={`/blog/${post.slug}`}
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
        >
          Read more
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  )
}
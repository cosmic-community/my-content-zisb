import Link from 'next/link'
import type { Page } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface PageCardProps {
  page: Page
}

export default function PageCard({ page }: PageCardProps) {
  if (!page) return null

  const headline = getMetafieldValue(page.metadata?.headline) || page.title
  const description = getMetafieldValue(page.metadata?.seo_description)
  const heroImage = page.metadata?.hero_image

  return (
    <Link
      href={`/pages/${page.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-lg"
    >
      {heroImage?.imgix_url ? (
        <div className="aspect-[16/9] overflow-hidden bg-gray-100">
          <img
            src={`${heroImage.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={headline}
            width={400}
            height={225}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      ) : (
        <div className="flex aspect-[16/9] items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
          <span className="text-4xl">📄</span>
        </div>
      )}

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 transition-colors group-hover:text-brand-600">
          {headline}
        </h3>
        {description && <p className="mt-2 text-sm text-gray-600 line-clamp-2">{description}</p>}
      </div>
    </Link>
  )
}
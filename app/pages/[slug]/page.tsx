// app/pages/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPage, getMetafieldValue } from '@/lib/cosmic'

export const revalidate = 60

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const page = await getPage(slug)

  if (!page) {
    return { title: 'Page Not Found | My Content' }
  }

  const description =
    getMetafieldValue(page.metadata?.seo_description) || 'Learn more on this page.'

  return {
    title: `${getMetafieldValue(page.metadata?.headline) || page.title} | My Content`,
    description,
  }
}

export default async function SinglePage({ params }: PageProps) {
  const { slug } = await params
  const page = await getPage(slug)

  if (!page) {
    notFound()
  }

  const headline = getMetafieldValue(page.metadata?.headline) || page.title
  const heroImage = page.metadata?.hero_image
  const content = getMetafieldValue(page.metadata?.content)

  return (
    <article>
      {heroImage?.imgix_url ? (
        <div className="relative h-72 w-full overflow-hidden bg-gray-900 md:h-96">
          <img
            src={`${heroImage.imgix_url}?w=1920&h=800&fit=crop&auto=format,compress`}
            alt={headline}
            width={1920}
            height={400}
            className="h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <h1 className="px-4 text-center text-4xl font-extrabold text-white md:text-5xl">
              {headline}
            </h1>
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-brand-600 to-brand-800 py-20 text-center">
          <h1 className="px-4 text-4xl font-extrabold text-white md:text-5xl">{headline}</h1>
        </div>
      )}

      <div className="mx-auto max-w-3xl px-4 py-12">
        <Link
          href="/pages"
          className="mb-8 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
        >
          <span aria-hidden="true">←</span> Back to Pages
        </Link>

        {content ? (
          <div
            className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-brand-600"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        ) : (
          <p className="text-gray-600">This page has no content yet.</p>
        )}
      </div>
    </article>
  )
}
import type { Metadata } from 'next'
import PageCard from '@/components/PageCard'
import EmptyState from '@/components/EmptyState'
import { getPages } from '@/lib/cosmic'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Pages | My Content',
  description: 'Browse all of our pages.',
}

export default async function PagesIndex() {
  const pages = await getPages()

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900">Pages</h1>
        <p className="mt-3 text-lg text-gray-600">Everything you need to know.</p>
      </header>

      {pages.length > 0 ? (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((page) => (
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
  )
}
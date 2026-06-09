import Link from 'next/link'
import type { SiteSettings } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface HeaderProps {
  settings: SiteSettings | null
}

export default function Header({ settings }: HeaderProps) {
  const siteTitle = getMetafieldValue(settings?.metadata?.site_title) || 'My Content'
  const logo = settings?.metadata?.logo

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-3">
          {logo?.imgix_url ? (
            <img
              src={`${logo.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
              alt={siteTitle}
              width={40}
              height={40}
              className="h-10 w-10 rounded-md object-cover"
            />
          ) : (
            <span className="text-2xl">📝</span>
          )}
          <span className="text-lg font-bold text-gray-900">{siteTitle}</span>
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="text-gray-600 transition-colors hover:text-brand-600">
            Home
          </Link>
          <Link href="/blog" className="text-gray-600 transition-colors hover:text-brand-600">
            Blog
          </Link>
          <Link href="/pages" className="text-gray-600 transition-colors hover:text-brand-600">
            Pages
          </Link>
        </nav>
      </div>
    </header>
  )
}
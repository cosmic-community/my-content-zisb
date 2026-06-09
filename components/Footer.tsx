import Link from 'next/link'
import type { SiteSettings, SocialLinks } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface FooterProps {
  settings: SiteSettings | null
}

export default function Footer({ settings }: FooterProps) {
  const siteTitle = getMetafieldValue(settings?.metadata?.site_title) || 'My Content'
  const footerText = getMetafieldValue(settings?.metadata?.footer_text)
  const contactEmail = getMetafieldValue(settings?.metadata?.contact_email)
  const social: SocialLinks = settings?.metadata?.social_links || {}
  const year = new Date().getFullYear()

  const socialEntries = Object.entries(social).filter(
    ([, url]) => typeof url === 'string' && url.length > 0
  ) as [string, string][]

  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row">
          <div className="max-w-sm">
            <h3 className="text-lg font-bold text-gray-900">{siteTitle}</h3>
            {footerText && <p className="mt-2 text-sm text-gray-600">{footerText}</p>}
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex gap-6 text-sm font-medium">
              <Link href="/" className="text-gray-600 hover:text-brand-600">
                Home
              </Link>
              <Link href="/blog" className="text-gray-600 hover:text-brand-600">
                Blog
              </Link>
              <Link href="/pages" className="text-gray-600 hover:text-brand-600">
                Pages
              </Link>
            </div>

            {contactEmail && (
              <a
                href={`mailto:${contactEmail}`}
                className="text-sm text-gray-600 hover:text-brand-600"
              >
                {contactEmail}
              </a>
            )}

            {socialEntries.length > 0 && (
              <div className="flex gap-4 text-sm">
                {socialEntries.map(([name, url]) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="capitalize text-gray-600 hover:text-brand-600"
                  >
                    {name}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-6 text-sm text-gray-500">
          © {year} {siteTitle}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
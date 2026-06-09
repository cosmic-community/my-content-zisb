import type { SiteSettings } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface HeroProps {
  settings: SiteSettings | null
}

export default function Hero({ settings }: HeroProps) {
  const siteTitle = getMetafieldValue(settings?.metadata?.site_title) || 'My Content'
  const tagline =
    getMetafieldValue(settings?.metadata?.tagline) ||
    'A modern content management website powered by Cosmic.'

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-600 to-brand-800 text-white">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-white blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-brand-300 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 py-24 text-center md:py-32">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          {siteTitle}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-brand-100 md:text-xl">{tagline}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="/blog"
            className="rounded-lg bg-white px-6 py-3 font-semibold text-brand-700 shadow-md transition-transform hover:scale-105"
          >
            Read the Blog
          </a>
          <a
            href="/pages"
            className="rounded-lg border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
          >
            Explore Pages
          </a>
        </div>
      </div>
    </section>
  )
}
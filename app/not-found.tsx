import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <span className="text-6xl">🔍</span>
      <h1 className="mt-6 text-3xl font-extrabold text-gray-900">Page Not Found</h1>
      <p className="mt-3 max-w-md text-gray-600">
        Sorry, we couldn&apos;t find the page you were looking for.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white shadow-md transition-colors hover:bg-brand-700"
      >
        Back Home
      </Link>
    </div>
  )
}
interface EmptyStateProps {
  title: string
  message: string
  emoji?: string
}

export default function EmptyState({ title, message, emoji = '📭' }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 px-6 py-20 text-center">
      <span className="text-5xl">{emoji}</span>
      <h3 className="mt-4 text-xl font-bold text-gray-900">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-gray-600">{message}</p>
    </div>
  )
}
type Props = { title: string; hint?: string }

export function EmptyState({ title, hint }: Props) {
  return (
    <div className="py-12 text-center">
      <p className="text-lg font-semibold">{title}</p>
      {hint && <p className="mt-1 text-gray-600">{hint}</p>}
    </div>
  )
}
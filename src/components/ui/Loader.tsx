export function Loader({ label = 'Loading…' }: { label?: string }) {
  return (
    <div role="status" className="flex items-center gap-3 py-10 text-gray-600">
      <span
        aria-hidden="true"
        className="size-5 animate-spin rounded-full border-2 border-gray-300 border-t-primary"
      />
      {label}
    </div>
  )
}
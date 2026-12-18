export function ProductImage({ name }: { name: string }) {
  return (
    <div
      aria-hidden="true"
      className="flex aspect-square items-center justify-center rounded-lg bg-green-50 text-5xl font-bold text-primary"
    >
      {name.charAt(0)}
    </div>
  )
}
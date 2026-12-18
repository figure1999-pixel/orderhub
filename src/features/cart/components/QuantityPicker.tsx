type Props = {
  label: string
  value: number
  max: number
  onChange: (value: number) => void
}

const step = 'px-3 py-1 text-lg disabled:text-gray-400'

export function QuantityPicker({ label, value, max, onChange }: Props) {
  return (
    <div role="group" aria-label={label} className="inline-flex items-center rounded border">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        className={step}
      >
        −
      </button>
      <span aria-live="polite" className="min-w-8 text-center">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className={step}
      >
        +
      </button>
    </div>
  )
}
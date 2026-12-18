import { useField } from 'formik'

type Props = {
  name: string
  label: string
  type?: string
  autoComplete?: string
  placeholder?: string
  as?: 'input' | 'textarea'
}

export function FormField({
  name,
  label,
  type = 'text',
  autoComplete,
  placeholder,
  as = 'input',
}: Props) {
  const [field, meta] = useField(name)
  const error = meta.touched ? meta.error : undefined
  const errorId = `${name}-error`

  const shared = {
    ...field,
    id: name,
    autoComplete,
    placeholder,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
    className: `w-full rounded border bg-white px-3 py-2 ${error ? 'border-red-600' : 'border-gray-300'}`,
  }

  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      {as === 'textarea' ? <textarea rows={3} {...shared} /> : <input type={type} {...shared} />}
      {error && (
        <p id={errorId} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}
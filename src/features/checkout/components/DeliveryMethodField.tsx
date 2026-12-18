import { Field } from 'formik'
import { DELIVERY_FEES_KOBO, type DeliveryMethod } from '../../../lib/constants'
import { formatNaira } from '../../../lib/currency'

const options: { value: DeliveryMethod; label: string }[] = [
  { value: 'delivery', label: 'Home delivery' },
  { value: 'pickup', label: 'Pickup' },
]

export function DeliveryMethodField() {
  return (
    <fieldset>
      <legend className="mb-1 text-sm font-medium">Delivery method</legend>
      <div className="space-y-2">
        {options.map(({ value, label }) => {
          const fee = DELIVERY_FEES_KOBO[value]
          return (
            <label key={value} className="flex items-center gap-3 rounded border p-3">
              <Field type="radio" name="deliveryMethod" value={value} className="size-4 accent-primary" />
              <span>
                {label} ({fee > 0 ? formatNaira(fee) : 'free'})
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
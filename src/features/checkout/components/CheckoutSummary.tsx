import { VAT_RATE, type DeliveryMethod } from '../../../lib/constants'
import { formatNaira } from '../../../lib/currency'
import type { Cart } from '../../../types/cart'
import { getTotals } from '../../cart'

type Props = { cart: Cart; method: DeliveryMethod }

export function CheckoutSummary({ cart, method }: Props) {
  const { subtotalKobo, vatKobo, deliveryKobo, totalKobo } = getTotals(cart, method)
  const rows: [string, number][] = [
    ['Subtotal', subtotalKobo],
    [`VAT (${(VAT_RATE * 100).toFixed(1)}%)`, vatKobo],
    ['Delivery', deliveryKobo],
  ]

  return (
    <aside aria-labelledby="checkout-summary" className="rounded-lg border bg-white p-6">
      <h2 id="checkout-summary" className="text-lg font-bold">
        Order summary
      </h2>
      <ul className="mt-4 space-y-1 text-sm">
        {cart.map(({ product, quantity }) => (
          <li key={product.id} className="flex justify-between gap-2">
            <span>
              {product.name} × {quantity}
            </span>
            <span>{formatNaira(product.priceKobo * quantity)}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-4 space-y-2 border-t pt-4">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between">
            <dt>{label}</dt>
            <dd>{formatNaira(value)}</dd>
          </div>
        ))}
        <div className="flex justify-between border-t pt-2 text-lg font-bold">
          <dt>Total</dt>
          <dd>{formatNaira(totalKobo)}</dd>
        </div>
      </dl>
    </aside>
  )
}
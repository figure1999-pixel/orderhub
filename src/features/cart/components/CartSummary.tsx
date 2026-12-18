import { Link } from 'react-router-dom'
import { VAT_RATE } from '../../../lib/constants'
import { formatNaira } from '../../../lib/currency'
import { useCart } from '../hooks/useCart'
import { getTotals } from '../utils/carts'

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

export function CartSummary() {
  const { cart } = useCart()
  const { subtotalKobo, vatKobo, totalKobo } = getTotals(cart, 'pickup')

  return (
    <aside aria-labelledby="summary-heading" className="h-fit rounded-lg border bg-white p-6">
      <h2 id="summary-heading" className="text-lg font-bold">
        Order summary
      </h2>
      <dl className="mt-4 space-y-2">
        <Row label="Subtotal" value={formatNaira(subtotalKobo)} />
        <Row label={`VAT (${(VAT_RATE * 100).toFixed(1)}%)`} value={formatNaira(vatKobo)} />
        <Row label="Delivery" value="Added at checkout" />
        <div className="flex justify-between border-t pt-2 text-lg font-bold">
          <dt>Total</dt>
          <dd>{formatNaira(totalKobo)}</dd>
        </div>
      </dl>
      <Link
        to="/checkout"
        className="mt-6 block rounded bg-primary px-4 py-3 text-center font-semibold text-white hover:bg-primary-dark"
      >
        Go to checkout
      </Link>
    </aside>
  )
}
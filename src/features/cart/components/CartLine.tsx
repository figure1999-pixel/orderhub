import { Link } from 'react-router-dom'
import { formatNaira } from '../../../lib/currency'
import type { CartItem } from '../../../types/cart'
import { useCart } from '../hooks/useCart'
import { QuantityPicker } from './QuantityPicker'

export function CartLine({ item }: { item: CartItem }) {
  const { setQuantity, remove } = useCart()
  const { product, quantity } = item

  return (
    <li className="flex flex-wrap items-center gap-4 border-b py-4">
      <div className="min-w-0 flex-1">
        <Link to={`/products/${product.id}`} className="font-semibold hover:text-primary">
          {product.name}
        </Link>
        <p className="text-sm text-gray-600">{formatNaira(product.priceKobo)} each</p>
      </div>
      <QuantityPicker
        label={`Quantity of ${product.name}`}
        value={quantity}
        max={product.stock}
        onChange={(next) => setQuantity(product.id, next)}
      />
      <p className="w-28 text-right font-semibold">{formatNaira(product.priceKobo * quantity)}</p>
      <button
        type="button"
        aria-label={`Remove ${product.name}`}
        onClick={() => remove(product.id)}
        className="text-sm text-red-700 underline"
      >
        Remove
      </button>
    </li>
  )
}
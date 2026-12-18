import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'

export function CartLink() {
  const { count } = useCart()

  return (
    <Link
      to="/cart"
      aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`}
      className="text-gray-700 hover:text-primary"
    >
      Cart
      {count > 0 && (
        <span aria-hidden="true" className="ml-1 rounded-full bg-primary px-2 py-0.5 text-xs text-white">
          {count}
        </span>
      )}
    </Link>
  )
}
import { Link } from 'react-router-dom'
import { EmptyState } from '../../../components/ui/EmptyState'
import { CartLine } from '../components/CartLine'
import { CartSummary } from '../components/CartSummary'
import { useCart } from '../hooks/useCart'

export function CartPage() {
  const { cart } = useCart()

  if (cart.length === 0) {
    return (
      <div>
        <h1 className="text-3xl font-bold">Your cart</h1>
        <EmptyState title="Your cart is empty" hint="Add something from the catalogue." />
        <div className="text-center">
          <Link
            to="/products"
            className="inline-block rounded bg-primary px-5 py-3 font-semibold text-white hover:bg-primary-dark"
          >
            Browse products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Your cart</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_20rem]">
        <ul>
          {cart.map((item) => (
            <CartLine key={item.product.id} item={item} />
          ))}
        </ul>
        <CartSummary />
      </div>
    </div>
  )
}
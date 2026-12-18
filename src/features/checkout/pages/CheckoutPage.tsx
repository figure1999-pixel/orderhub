import { Link } from 'react-router-dom'
import { EmptyState } from '../../../components/ui/EmptyState'
import { useCart } from '../../cart'
import { CheckoutForm } from '../components/CheckoutForm'

export function CheckoutPage() {
  const { cart } = useCart()

  if (cart.length === 0) {
    return (
      <div>
        <h1 className="text-3xl font-bold">Checkout</h1>
        <EmptyState title="Your cart is empty" hint="Add something before checking out." />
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
      <h1 className="text-3xl font-bold">Checkout</h1>
      <div className="mt-6">
        <CheckoutForm />
      </div>
    </div>
  )
}
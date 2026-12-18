import type { Product } from '../../../types/products'
import { useCart } from '../hooks/useCart'

type Props = { product: Product; quantity?: number }

export function AddToCartButton({ product, quantity = 1 }: Props) {
  const { cart, add } = useCart()
  const inCart = cart.find((item) => item.product.id === product.id)?.quantity ?? 0
  const unavailable = inCart >= product.stock

  return (
    <button
      type="button"
      disabled={unavailable}
      onClick={() => add(product, quantity)}
      className="rounded bg-primary px-4 py-2 font-semibold text-white hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-600"
    >
      {inCart > 0 && unavailable ? 'Max in cart' : 'Add to cart'}
    </button>
  )
}
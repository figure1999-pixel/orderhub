import { createContext } from 'react'
import type { Cart } from '../../../types/cart'
import type { Product } from '../../../types/products'

export type CartContextValue = {
  cart: Cart
  count: number
  subtotalKobo: number
  add: (product: Product, quantity?: number) => void
  remove: (productId: string) => void
  setQuantity: (productId: string, quantity: number) => void
  clear: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)
import type { Cart } from '../../../types/cart'
import type { Product } from '../../../types/products'
import { DELIVERY_FEES_KOBO, type DeliveryMethod } from '../../../lib/constants'
import { addVat } from '../../../lib/currency'

export function removeItem(cart: Cart, productId: string): Cart {
  return cart.filter((item) => item.product.id !== productId)
}

export function setQty(cart: Cart, productId: string, quantity: number): Cart {
  if (quantity < 1) return removeItem(cart, productId)
  return cart.map((item) =>
    item.product.id === productId
      ? { ...item, quantity: Math.min(quantity, item.product.stock) }
      : item,
  )
}

export function addItem(cart: Cart, product: Product, quantity = 1): Cart {
  if (product.stock < 1 || quantity < 1) return cart
  const existing = cart.find((item) => item.product.id === product.id)
  if (!existing) return [...cart, { product, quantity: Math.min(quantity, product.stock) }]
  return setQty(cart, product.id, existing.quantity + quantity)
}

export function cartCount(cart: Cart): number {
  return cart.reduce((count, item) => count + item.quantity, 0)
}

export function cartSubtotal(cart: Cart): number {
  return cart.reduce((sum, item) => sum + item.product.priceKobo * item.quantity, 0)
}

export function getTotals(cart: Cart, method: DeliveryMethod) {
  const subtotalKobo = cartSubtotal(cart)
  const vatKobo = addVat(subtotalKobo) - subtotalKobo
  const deliveryKobo = cart.length > 0 ? DELIVERY_FEES_KOBO[method] : 0
  return { subtotalKobo, vatKobo, deliveryKobo, totalKobo: subtotalKobo + vatKobo + deliveryKobo }
}
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { load, save } from '../../../lib/storage'
import type { Cart } from '../../../types/cart'
import type { Product } from '../../../types/products'
import { addItem, cartCount, cartSubtotal, removeItem, setQty } from '../utils/carts'
import { CartContext } from './cart-context'

const CART_KEY = 'orderhub.cart'

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>(() => load<Cart>(CART_KEY, []))

  useEffect(() => save(CART_KEY, cart), [cart])

  const value = useMemo(
    () => ({
      cart,
      count: cartCount(cart),
      subtotalKobo: cartSubtotal(cart),
      add: (product: Product, quantity?: number) =>
        setCart((current) => addItem(current, product, quantity)),
      remove: (productId: string) => setCart((current) => removeItem(current, productId)),
      setQuantity: (productId: string, quantity: number) =>
        setCart((current) => setQty(current, productId, quantity)),
      clear: () => setCart([]),
    }),
    [cart],
    )
    

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
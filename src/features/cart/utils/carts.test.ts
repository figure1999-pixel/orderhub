import type { Cart } from '../../../types/cart'
import type { Product } from '../../../types/products'
import { addItem, cartCount, cartSubtotal, getTotals, removeItem, setQty } from './carts'

const rice: Product = {
  id: 'rice',
  name: 'Rice 5kg',
  description: '',
  priceKobo: 500000,
  category: 'Grains',
  image: '',
  stock: 5,
}
const beans: Product = { ...rice, id: 'beans', name: 'Beans 2kg', priceKobo: 200000, stock: 0 }

const frozen = (cart: Cart) => Object.freeze(cart) as Cart

describe('addItem', () => {
  it('adds a new product', () => {
    expect(addItem([], rice)).toEqual([{ product: rice, quantity: 1 }])
  })
  it('increases quantity for an existing product', () => {
    const cart = frozen([{ product: rice, quantity: 1 }])
    expect(addItem(cart, rice, 2)[0].quantity).toBe(3)
  })
  it('never goes above stock', () => {
    const cart = [{ product: rice, quantity: 4 }]
    expect(addItem(cart, rice, 10)[0].quantity).toBe(5)
  })
  it('ignores out-of-stock products', () => {
    expect(addItem([], beans)).toEqual([])
  })
})

describe('removeItem', () => {
  it('removes the product without changing the original', () => {
    const cart = frozen([{ product: rice, quantity: 1 }])
    expect(removeItem(cart, 'rice')).toEqual([])
    expect(cart).toHaveLength(1)
  })
  it('does nothing for an unknown id', () => {
    const cart = [{ product: rice, quantity: 1 }]
    expect(removeItem(cart, 'nope')).toEqual(cart)
  })
})

describe('setQty', () => {
  it('sets a new quantity', () => {
    const cart = frozen([{ product: rice, quantity: 1 }])
    expect(setQty(cart, 'rice', 3)[0].quantity).toBe(3)
  })
  it('removes the item when quantity is below 1', () => {
    expect(setQty([{ product: rice, quantity: 2 }], 'rice', 0)).toEqual([])
  })
  it('caps quantity at stock', () => {
    expect(setQty([{ product: rice, quantity: 1 }], 'rice', 99)[0].quantity).toBe(5)
  })
})

describe('cartCount and cartSubtotal', () => {
  const cart = [{ product: rice, quantity: 2 }]
  it('counts all units', () => {
    expect(cartCount(cart)).toBe(2)
    expect(cartCount([])).toBe(0)
  })
  it('adds up prices in kobo', () => {
    expect(cartSubtotal(cart)).toBe(1000000)
    expect(cartSubtotal([])).toBe(0)
  })
})

describe('getTotals', () => {
  const cart = [{ product: rice, quantity: 2 }]
  it('adds VAT and delivery', () => {
    expect(getTotals(cart, 'delivery')).toEqual({
      subtotalKobo: 1000000,
      vatKobo: 75000,
      deliveryKobo: 150000,
      totalKobo: 1225000,
    })
  })
  it('has no delivery fee for pickup', () => {
    expect(getTotals(cart, 'pickup').totalKobo).toBe(1075000)
  })
  it('is all zeros for an empty cart', () => {
    expect(getTotals([], 'delivery').totalKobo).toBe(0)
  })
})
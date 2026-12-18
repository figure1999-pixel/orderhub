import { products } from './products'

describe('seed products', () => {
  it('has at least 20 products with unique ids', () => {
    expect(products.length).toBeGreaterThanOrEqual(20)
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length)
  })
  it('stores prices as positive whole kobo', () => {
    for (const p of products) {
      expect(Number.isInteger(p.priceKobo)).toBe(true)
      expect(p.priceKobo).toBeGreaterThan(0)
    }
  })
})
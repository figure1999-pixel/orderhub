import type { Product } from '../../../types/products'
import { filterProducts, parseSort } from './filterProducts'

const make = (id: string, name: string, category: string, priceKobo: number): Product => ({
  id,
  name,
  category,
  priceKobo,
  description: '',
  image: '',
  stock: 5,
})

const items = [
  make('a', 'Rice', 'Grains', 300),
  make('b', 'Beans', 'Grains', 100),
  make('c', 'Tomato', 'Vegetables', 200),
]
const none = { q: '', category: '', sort: 'default' as const }
const ids = (list: Product[]) => list.map((p) => p.id)

describe('filterProducts', () => {
  it('returns everything with no filters', () => {
    expect(ids(filterProducts(items, none))).toEqual(['a', 'b', 'c'])
  })
  it('searches by name, ignoring case and spaces', () => {
    expect(ids(filterProducts(items, { ...none, q: ' RIC ' }))).toEqual(['a'])
  })
  it('filters by category', () => {
    expect(ids(filterProducts(items, { ...none, category: 'Grains' }))).toEqual(['a', 'b'])
  })
  it('combines search and category', () => {
    expect(filterProducts(items, { ...none, q: 'to', category: 'Grains' })).toEqual([])
  })
  it('sorts by price low to high', () => {
    expect(ids(filterProducts(items, { ...none, sort: 'price-asc' }))).toEqual(['b', 'c', 'a'])
  })
  it('sorts by price high to low', () => {
    expect(ids(filterProducts(items, { ...none, sort: 'price-desc' }))).toEqual(['a', 'c', 'b'])
  })
  it('sorts by name', () => {
    expect(ids(filterProducts(items, { ...none, sort: 'name' }))).toEqual(['b', 'a', 'c'])
  })
  it('does not change the original list', () => {
    const copy = [...items]
    filterProducts(items, { ...none, sort: 'price-asc' })
    expect(items).toEqual(copy)
  })
})

describe('parseSort', () => {
  it('accepts valid values', () => {
    expect(parseSort('price-asc')).toBe('price-asc')
  })
  it('falls back to default for anything else', () => {
    expect(parseSort('nonsense')).toBe('default')
    expect(parseSort(null)).toBe('default')
  })
})
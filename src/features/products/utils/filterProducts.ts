import type { Product } from '../../../types/products'

export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name'

export type Filters = { q: string; category: string; sort: SortOption }

const sorters: Record<SortOption, ((a: Product, b: Product) => number) | null> = {
  default: null,
  'price-asc': (a, b) => a.priceKobo - b.priceKobo,
  'price-desc': (a, b) => b.priceKobo - a.priceKobo,
  name: (a, b) => a.name.localeCompare(b.name),
}

export function parseSort(value: string | null): SortOption {
  return value === 'price-asc' || value === 'price-desc' || value === 'name' ? value : 'default'
}

export function filterProducts(products: Product[], { q, category, sort }: Filters): Product[] {
  const term = q.trim().toLowerCase()
  const result = products.filter(
    (p) => (!category || p.category === category) && (!term || p.name.toLowerCase().includes(term)),
  )
  const compare = sorters[sort]
  return compare ? result.sort(compare) : result
}
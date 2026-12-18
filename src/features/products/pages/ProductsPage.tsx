import { useSearchParams } from 'react-router-dom'
import { EmptyState } from '../../../components/ui/EmptyState'
import { ErrorState } from '../../../components/ui/ErrorState'
import { Loader } from '../../../components/ui/Loader'
import { ProductCard } from '../components/ProductCard'
import { ProductFilters } from '../components/ProductFilters'
import { useCategories, useProducts } from '../hooks/useProducts'
import { filterProducts, parseSort } from '../utils/filterProducts'

export function ProductsPage() {
  const [params, setParams] = useSearchParams()
  const { data: products, isPending, isError, refetch } = useProducts()
  const { data: categories = [] } = useCategories()

  const q = params.get('q') ?? ''
  const category = params.get('category') ?? ''
  const sort = params.get('sort') ?? ''

  function updateParam(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const visible = products ? filterProducts(products, { q, category, sort: parseSort(sort) }) : []

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Products</h1>
      <ProductFilters
        q={q}
        category={category}
        sort={sort}
        categories={categories}
        onChange={updateParam}
      />
      {isPending && <Loader label="Loading products…" />}
      {isError && (
        <ErrorState message="We couldn't load the products." onRetry={() => void refetch()} />
      )}
      {products && visible.length === 0 && (
        <EmptyState title="No products found" hint="Try a different search or category." />
      )}
      {visible.length > 0 && (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
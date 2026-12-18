import { Link, useParams } from 'react-router-dom'
import { ErrorState } from '../../../components/ui/ErrorState'
import { Loader } from '../../../components/ui/Loader'
import { formatNaira } from '../../../lib/currency'
import { ProductImage } from '../components/ProductImage'
import { useProduct } from '../hooks/useProducts'
import { AddToCartForm } from '../../cart'

export function ProductDetailPage() {
  const { id = '' } = useParams()
  const { data: product, isPending, error, refetch } = useProduct(id)

  if (isPending) return <Loader label="Loading product…" />

  if (error) {
    const notFound = error.message === 'Product not found'
    return (
      <ErrorState
        message={notFound ? "That product doesn't exist." : "We couldn't load this product."}
        onRetry={notFound ? undefined : () => void refetch()}
      />
    )
  }

  const stockLabel =
    product.stock < 1 ? 'Out of stock' : product.stock <= 5 ? `Only ${product.stock} left` : 'In stock'

  return (
    <div>
      <Link to="/products" className="text-primary underline">
        ← Back to products
      </Link>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <ProductImage name={product.name} />
        <div>
          <p className="text-sm text-gray-600">{product.category}</p>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="mt-2 text-2xl font-bold">{formatNaira(product.priceKobo)}</p>
          <p className="mt-4 text-gray-700">{product.description}</p>
          <p className="mt-4 text-sm font-medium">{stockLabel}</p>
          <AddToCartForm product={product} />
        </div>
      </div>
    </div>
  )
}
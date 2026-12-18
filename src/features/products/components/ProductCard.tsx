import { Link } from 'react-router-dom'
import { formatNaira } from '../../../lib/currency'
import type { Product } from '../../../types/products'
import { AddToCartButton } from '../../cart'
import { ProductImage } from './ProductImage'

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex h-full flex-col rounded-lg border bg-white p-4">
      <Link to={`/products/${product.id}`} className="group">
        <ProductImage name={product.name} />
        <h2 className="mt-3 font-semibold group-hover:text-primary">{product.name}</h2>
      </Link>
      <p className="text-sm text-gray-600">{product.category}</p>
      <p className="mt-auto pt-2 text-lg font-bold">{formatNaira(product.priceKobo)}</p>
      {product.stock < 1 && <p className="text-sm font-medium text-red-700">Out of stock</p>}
      <div className="pt-3">
        <AddToCartButton product={product} />
      </div>
    </article>
  )
}
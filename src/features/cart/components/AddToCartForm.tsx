import { useState } from 'react'
import type { Product } from '../../../types/products'
import { AddToCartButton } from './AddToCartButton'
import { QuantityPicker } from './QuantityPicker'

export function AddToCartForm({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1)

  if (product.stock < 1) return null

  return (
    <div className="mt-6 flex flex-wrap items-center gap-4">
      <QuantityPicker label="Quantity" value={quantity} max={product.stock} onChange={setQuantity} />
      <AddToCartButton product={product} quantity={quantity} />
    </div>
  )
}
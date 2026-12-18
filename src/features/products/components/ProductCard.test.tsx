import { screen } from '@testing-library/react'
import { renderWithProviders } from '../../../test/test-utils'
import type { Product } from '../../../types/products'
import { ProductCard } from './ProductCard'

const product: Product = {
  id: 'rice',
  name: 'Rice 5kg',
  description: '',
  priceKobo: 500000,
  category: 'Grains',
  image: '',
  stock: 5,
}

describe('ProductCard', () => {
  it('shows name and price and links to the detail page', () => {
    renderWithProviders(<ProductCard product={product} />)
    expect(screen.getByRole('heading', { name: 'Rice 5kg' })).toBeInTheDocument()
    expect(screen.getByText('₦5,000.00')).toBeInTheDocument()
    expect(screen.getByRole('link')).toHaveAttribute('href', '/products/rice')
  })
  it('marks sold out products', () => {
    renderWithProviders(<ProductCard product={{ ...product, stock: 0 }} />)
    expect(screen.getByText('Out of stock')).toBeInTheDocument()
  })
})
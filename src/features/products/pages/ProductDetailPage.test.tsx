import { screen } from '@testing-library/react'
import { Route, Routes } from 'react-router-dom'
import { renderWithProviders } from '../../../test/test-utils'
import { ProductDetailPage } from './ProductDetailPage'


const renderAt = (route: string) =>
  renderWithProviders(
    <Routes>
      <Route path="/products/:id" element={<ProductDetailPage />} />
    </Routes>,
    { route },
  )

beforeEach(() => localStorage.clear())

describe('ProductDetailPage', () => {
  it('shows the product details', async () => {
    renderAt('/products/rice-5kg')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Long Grain Rice 5kg' }),
    ).toBeInTheDocument()
    expect(screen.getByText('₦9,500.00')).toBeInTheDocument()
    expect(screen.getByText('In stock')).toBeInTheDocument()
  })

  it('shows when a product is out of stock', async () => {
    renderAt('/products/pineapple')
    expect(await screen.findByText('Out of stock')).toBeInTheDocument()
  })

  it('shows a not found message for a bad id, with no retry button', async () => {
    renderAt('/products/nope')
    expect(await screen.findByRole('alert')).toHaveTextContent("doesn't exist")
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})

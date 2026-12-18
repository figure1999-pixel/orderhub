import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { rice } from '../../../test/fixtures'
import { renderWithProviders } from '../../../test/test-utils'
import { CartPage } from './CartPage'

function preload(quantity: number) {
  localStorage.setItem('orderhub.cart', JSON.stringify([{ product: rice, quantity }]))
}

beforeEach(() => localStorage.clear())

describe('CartPage', () => {
  it('shows an empty state with a link to the products', () => {
    renderWithProviders(<CartPage />)
    expect(screen.getByText('Your cart is empty')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Browse products' })).toHaveAttribute('href', '/products')
  })

  it('lists items with line totals and an order summary', () => {
    preload(2)
    renderWithProviders(<CartPage />)
    const line = within(screen.getByRole('list'))
    expect(line.getByText('Rice 5kg')).toBeInTheDocument()
    expect(line.getByText('₦10,000.00')).toBeInTheDocument()
    const summary = within(screen.getByRole('complementary'))
    expect(summary.getByText('₦750.00')).toBeInTheDocument()
    expect(summary.getByText('₦10,750.00')).toBeInTheDocument()
  })

  it('updates the totals when the quantity changes', async () => {
    const user = userEvent.setup()
    preload(2)
    renderWithProviders(<CartPage />)
    await user.click(screen.getByRole('button', { name: 'Increase quantity' }))
    expect(within(screen.getByRole('list')).getByText('₦15,000.00')).toBeInTheDocument()
    expect(within(screen.getByRole('complementary')).getByText('₦16,125.00')).toBeInTheDocument()
  })

  it('stops at the available stock', () => {
    preload(5)
    renderWithProviders(<CartPage />)
    expect(screen.getByRole('button', { name: 'Increase quantity' })).toBeDisabled()
  })

  it('removes an item and returns to the empty state', async () => {
    const user = userEvent.setup()
    preload(1)
    renderWithProviders(<CartPage />)
    await user.click(screen.getByRole('button', { name: 'Remove Rice 5kg' }))
    expect(screen.getByText('Your cart is empty')).toBeInTheDocument()
  })
})
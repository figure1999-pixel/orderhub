import { screen } from '@testing-library/react'
import { Route, Routes } from 'react-router-dom'
import { renderWithProviders } from '../../../test/test-utils'
import { OrderPage } from './OrderPage'

vi.mock('../../../lib/paystack', () => ({ openPaystack: vi.fn() }))

const renderAt = (route: string) =>
  renderWithProviders(
    <Routes>
      <Route path="/orders/:id" element={<OrderPage />} />
    </Routes>,
    { route },
  )

beforeEach(() => localStorage.clear())

describe('OrderPage', () => {
  it('shows the order number, status and total', async () => {
    renderAt('/orders/ORD-1001')
    expect(await screen.findByRole('heading', { name: 'Order ORD-1001' })).toBeInTheDocument()
    expect(screen.getByText('Status: DELIVERED')).toBeInTheDocument()
    expect(screen.getByText('Total: ₦19,882.50')).toBeInTheDocument()
  })

  it('offers payment for an unpaid order', async () => {
    renderAt('/orders/ORD-1009')
    expect(await screen.findByRole('button', { name: 'Pay ₦5,800.00' })).toBeInTheDocument()
  })

  it('does not offer payment for a paid or delivered order', async () => {
    renderAt('/orders/ORD-1001')
    await screen.findByRole('heading', { name: 'Order ORD-1001' })
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('shows a not found message for an unknown order, with no retry button', async () => {
    renderAt('/orders/nope')
    expect(await screen.findByRole('alert')).toHaveTextContent("doesn't exist")
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
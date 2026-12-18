import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { api } from '../../../lib/api'
import { openPaystack } from '../../../lib/paystack'
import { renderWithProviders } from '../../../test/test-utils'
import { PayButton } from './PayButton'

vi.mock('../../../lib/paystack', () => ({ openPaystack: vi.fn() }))

beforeEach(() => {
  localStorage.clear()
  vi.mocked(openPaystack).mockReset()
})

async function renderButton() {
  const order = await api.getOrder('ORD-1009')
  renderWithProviders(<PayButton order={order} />)
}

describe('PayButton', () => {
  it('shows the amount to pay', async () => {
    await renderButton()
    expect(screen.getByRole('button', { name: 'Pay ₦5,800.00' })).toBeInTheDocument()
  })

  it('opens Paystack with the order details', async () => {
    const user = userEvent.setup()
    await renderButton()
    await user.click(screen.getByRole('button', { name: 'Pay ₦5,800.00' }))
    expect(openPaystack).toHaveBeenCalledWith(
      expect.objectContaining({
        email: 'bisi@example.com',
        amountKobo: 580000,
        reference: expect.stringMatching(/^ORD-1009-/),
      }),
    )
  })

  it('marks the order paid after a successful payment', async () => {
    const user = userEvent.setup()
    vi.mocked(openPaystack).mockImplementation(({ onSuccess }) => onSuccess('ref-777'))
    await renderButton()
    await user.click(screen.getByRole('button', { name: 'Pay ₦5,800.00' }))
    await waitFor(async () => {
      const order = await api.getOrder('ORD-1009')
      expect(order.status).toBe('PAID')
      expect(order.paymentReference).toBe('ref-777')
    })
  })

  it('shows a message and keeps the order unpaid when the payment is cancelled', async () => {
    const user = userEvent.setup()
    vi.mocked(openPaystack).mockImplementation(({ onCancel }) => onCancel())
    await renderButton()
    await user.click(screen.getByRole('button', { name: 'Pay ₦5,800.00' }))
    expect(await screen.findByRole('alert')).toHaveTextContent("wasn't completed")
    expect((await api.getOrder('ORD-1009')).status).toBe('PENDING')
  })

  it('shows the error from Paystack', async () => {
    const user = userEvent.setup()
    vi.mocked(openPaystack).mockImplementation(({ onError }) => onError('Card declined'))
    await renderButton()
    await user.click(screen.getByRole('button', { name: 'Pay ₦5,800.00' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Card declined')
  })
})
import { render, screen } from '@testing-library/react'
import { PaymentNotice } from './PaymentNotice'

describe('PaymentNotice', () => {
  it('confirms a successful payment', () => {
    render(<PaymentNotice result={{ status: 'paid' }} />)
    expect(screen.getByRole('status')).toHaveTextContent('Payment received')
  })

  it('explains a cancelled payment', () => {
    render(<PaymentNotice result={{ status: 'cancelled' }} />)
    expect(screen.getByRole('alert')).toHaveTextContent("wasn't completed")
  })

  it('shows the error message', () => {
    render(<PaymentNotice result={{ status: 'error', message: 'Card declined' }} />)
    expect(screen.getByRole('alert')).toHaveTextContent('Card declined')
  })
})
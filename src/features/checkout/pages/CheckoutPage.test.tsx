import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router-dom'
import { products } from '../../../data/products'
import { api } from '../../../lib/api'
import { openPaystack } from '../../../lib/paystack'
import { renderWithProviders } from '../../../test/test-utils'
import { CheckoutPage } from './CheckoutPage'

vi.mock('../../../lib/paystack', () => ({ openPaystack: vi.fn() }))

const rice = products.find((p) => p.id === 'rice-5kg')!
const PLACE_ORDER = 'Place order and pay'

function preloadCart() {
  localStorage.setItem('orderhub.cart', JSON.stringify([{ product: rice, quantity: 2 }]))
}

function renderCheckout() {
  return renderWithProviders(
    <Routes>
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/orders/:id" element={<p>Order page</p>} />
    </Routes>,
    { route: '/checkout' },
  )
}

async function fillForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Full name'), 'Ada Okafor')
  await user.type(screen.getByLabelText('Email'), 'ada@example.com')
  await user.type(screen.getByLabelText('Phone number'), '08012345678')
  await user.type(screen.getByLabelText('Delivery address'), '12 Admiralty Way, Lekki')
}

const cartIsEmpty = () => JSON.parse(localStorage.getItem('orderhub.cart') ?? '[]').length === 0

beforeEach(() => {
  localStorage.clear()
  vi.mocked(openPaystack).mockReset()
  vi.mocked(openPaystack).mockImplementation(({ onSuccess }) => onSuccess('ref-123'))
})
afterEach(() => vi.restoreAllMocks())

describe('CheckoutPage', () => {
  it('shows an empty state when the cart is empty', () => {
    renderCheckout()
    expect(screen.getByText('Your cart is empty')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: PLACE_ORDER })).not.toBeInTheDocument()
  })

  it('shows the order summary with delivery, and updates it for pickup', async () => {
    const user = userEvent.setup()
    preloadCart()
    renderCheckout()
    expect(screen.getByText('₦21,925.00')).toBeInTheDocument()
    await user.click(screen.getByRole('radio', { name: /pickup/i }))
    expect(screen.getByText('₦20,425.00')).toBeInTheDocument()
    expect(screen.queryByLabelText('Delivery address')).not.toBeInTheDocument()
  })

  it('shows a message for every empty required field and does not open Paystack', async () => {
    const user = userEvent.setup()
    preloadCart()
    renderCheckout()
    await user.click(screen.getByRole('button', { name: PLACE_ORDER }))
    expect(await screen.findByText('Enter your full name')).toBeInTheDocument()
    expect(screen.getByText('Enter your email address')).toBeInTheDocument()
    expect(screen.getByText('Enter your phone number')).toBeInTheDocument()
    expect(screen.getByText('Enter your delivery address')).toBeInTheDocument()
    expect(openPaystack).not.toHaveBeenCalled()
  })

  it('rejects an invalid phone number', async () => {
    const user = userEvent.setup()
    preloadCart()
    renderCheckout()
    await user.type(screen.getByLabelText('Phone number'), '123')
    await user.click(screen.getByRole('button', { name: PLACE_ORDER }))
    expect(await screen.findByText('Enter a valid Nigerian phone number')).toBeInTheDocument()
  })

  it('places the order, pays through Paystack, clears the cart and opens the order page', async () => {
    const user = userEvent.setup()
    preloadCart()
    renderCheckout()
    await fillForm(user)
    await user.click(screen.getByRole('button', { name: PLACE_ORDER }))
    expect(await screen.findByText('Order page')).toBeInTheDocument()
    expect(openPaystack).toHaveBeenCalledWith(
      expect.objectContaining({
        email: 'ada@example.com',
        amountKobo: 2192500,
        reference: expect.stringMatching(/^ORD-1011-/),
      }),
    )
    const order = await api.getOrder('ORD-1011')
    expect(order.status).toBe('PAID')
    expect(order.paymentReference).toBe('ref-123')
    await waitFor(() => expect(cartIsEmpty()).toBe(true))
    expect((await api.getProduct('rice-5kg')).stock).toBe(38)
  })

  it('keeps the order unpaid but still opens the order page when payment is cancelled', async () => {
    const user = userEvent.setup()
    vi.mocked(openPaystack).mockImplementation(({ onCancel }) => onCancel())
    preloadCart()
    renderCheckout()
    await fillForm(user)
    await user.click(screen.getByRole('button', { name: PLACE_ORDER }))
    expect(await screen.findByText('Order page')).toBeInTheDocument()
    expect((await api.getOrder('ORD-1011')).status).toBe('PENDING')
    await waitFor(() => expect(cartIsEmpty()).toBe(true))
  })

  it('still opens the order page when Paystack cannot start', async () => {
    const user = userEvent.setup()
    vi.mocked(openPaystack).mockImplementation(({ onError }) => onError('Payments are not set up'))
    preloadCart()
    renderCheckout()
    await fillForm(user)
    await user.click(screen.getByRole('button', { name: PLACE_ORDER }))
    expect(await screen.findByText('Order page')).toBeInTheDocument()
    expect((await api.getOrder('ORD-1011')).status).toBe('PENDING')
  })

  it('shows the error and keeps the cart when the order itself fails', async () => {
    const user = userEvent.setup()
    vi.spyOn(api, 'placeOrder').mockRejectedValueOnce(new Error('Not enough stock for Rice'))
    preloadCart()
    renderCheckout()
    await fillForm(user)
    await user.click(screen.getByRole('button', { name: PLACE_ORDER }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Not enough stock for Rice')
    expect(openPaystack).not.toHaveBeenCalled()
    expect(cartIsEmpty()).toBe(false)
  })
})
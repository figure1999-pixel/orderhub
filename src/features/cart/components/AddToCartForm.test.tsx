import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { rice } from '../../../test/fixtures'
import { renderWithProviders } from '../../../test/test-utils'
import { AddToCartForm } from './AddToCartForm'
import { CartLink } from './CartLink'

beforeEach(() => localStorage.clear())

const renderForm = (stock = 5) =>
  renderWithProviders(
    <>
      <CartLink />
      <AddToCartForm product={{ ...rice, stock }} />
    </>,
  )

describe('AddToCartForm', () => {
  it('adds one item and updates the header count', async () => {
    const user = userEvent.setup()
    renderForm()
    await user.click(screen.getByRole('button', { name: 'Add to cart' }))
    expect(screen.getByRole('link', { name: 'Cart, 1 item' })).toBeInTheDocument()
  })

  it('adds the chosen quantity', async () => {
    const user = userEvent.setup()
    renderForm()
    await user.click(screen.getByRole('button', { name: 'Increase quantity' }))
    await user.click(screen.getByRole('button', { name: 'Increase quantity' }))
    await user.click(screen.getByRole('button', { name: 'Add to cart' }))
    expect(screen.getByRole('link', { name: 'Cart, 3 items' })).toBeInTheDocument()
  })

  it('does not let the quantity go below 1 or above stock', async () => {
    const user = userEvent.setup()
    renderForm(2)
    expect(screen.getByRole('button', { name: 'Decrease quantity' })).toBeDisabled()
    await user.click(screen.getByRole('button', { name: 'Increase quantity' }))
    expect(screen.getByRole('button', { name: 'Increase quantity' })).toBeDisabled()
  })

  it('disables adding once the whole stock is in the cart', async () => {
    const user = userEvent.setup()
    renderForm(2)
    await user.click(screen.getByRole('button', { name: 'Add to cart' }))
    await user.click(screen.getByRole('button', { name: 'Add to cart' }))
    expect(screen.getByRole('button', { name: 'Max in cart' })).toBeDisabled()
  })

  it('shows nothing for out-of-stock products', () => {
    renderForm(0)
    expect(screen.queryByRole('button', { name: 'Add to cart' })).not.toBeInTheDocument()
  })
})
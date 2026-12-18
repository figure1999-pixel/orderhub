import { screen } from '@testing-library/react'
import { rice } from '../../test/fixtures'
import { renderWithProviders } from '../../test/test-utils'
import { Header } from './Header'

beforeEach(() => localStorage.clear())

describe('Header', () => {
  it('marks the current page link', () => {
    renderWithProviders(<Header />)
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
  })

  it('shows how many items are in the cart', () => {
    localStorage.setItem('orderhub.cart', JSON.stringify([{ product: rice, quantity: 2 }]))
    renderWithProviders(<Header />)
    expect(screen.getByRole('link', { name: 'Cart, 2 items' })).toHaveAttribute('href', '/cart')
  })
})
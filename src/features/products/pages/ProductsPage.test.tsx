import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { api } from '../../../lib/api'
import { renderWithProviders } from '../../../test/test-utils'
import { ProductsPage } from './ProductsPage'

const rice = { name: 'Long Grain Rice 5kg' }

beforeEach(() => localStorage.clear())
afterEach(() => vi.restoreAllMocks())

describe('ProductsPage', () => {
  it('shows a loader, then the products', async () => {
    renderWithProviders(<ProductsPage />)
    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(await screen.findByRole('heading', rice)).toBeInTheDocument()
  })

  it('filters by the search text', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ProductsPage />)
    await screen.findByRole('heading', rice)
    await user.type(screen.getByLabelText('Search'), 'rice')
    expect(screen.getByRole('heading', rice)).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Brown Beans 2kg' })).not.toBeInTheDocument()
  })

  it('shows an empty state when nothing matches', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ProductsPage />)
    await screen.findByRole('heading', rice)
    await user.type(screen.getByLabelText('Search'), 'zzz')
    expect(screen.getByText('No products found')).toBeInTheDocument()
  })

  it('starts filtered when the URL has a category', async () => {
    renderWithProviders(<ProductsPage />, { route: '/products?category=Drinks' })
    expect(await screen.findByRole('heading', { name: 'Zobo Drink 1L' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', rice)).not.toBeInTheDocument()
  })

  it('shows an error with a retry button when loading fails', async () => {
    vi.spyOn(api, 'getProducts').mockRejectedValueOnce(new Error('Network down'))
    renderWithProviders(<ProductsPage />)
    expect(await screen.findByRole('alert')).toHaveTextContent("couldn't load")
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(await screen.findByRole('heading', rice)).toBeInTheDocument()
  })
})
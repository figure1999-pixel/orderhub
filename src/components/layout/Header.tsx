import { Link, NavLink } from 'react-router-dom'
import { CartLink } from '../../features/cart'

export function Header() {
  return (
    <header className="sticky top-0 border-b bg-white">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="text-lg font-bold text-primary">
          OrderHub
        </Link>
        <nav aria-label="Main" className="flex items-center gap-4 text-gray-700">
          <NavLink to="/" className="hover:text-primary">
            Home
          </NavLink>
          <NavLink to="/products" className="hover:text-primary">
            Products
          </NavLink>
          <CartLink />
        </nav>
      </div>
    </header>
  )
}
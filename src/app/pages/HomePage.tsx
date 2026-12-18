import { Link } from 'react-router-dom'

export function HomePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Welcome to OrderHub</h1>
      <Link
        to="/products"
        className="mt-6 inline-block rounded bg-primary px-5 py-3 font-semibold text-white hover:bg-primary-dark"
      >
        Shop now
      </Link>
    </div>
  )
}
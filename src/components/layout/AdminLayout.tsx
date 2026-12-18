import { NavLink, Outlet } from 'react-router-dom'

export function AdminLayout() {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="bg-gray-900 p-4 text-white md:w-60">
        <p className="mb-4 font-bold">OrderHub Admin</p>
        <nav aria-label="Admin">
          <NavLink to="/admin" end className="block py-1">
            Overview
          </NavLink>
        </nav>
      </aside>
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  )
}
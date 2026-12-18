export type Role = 'customer' | 'staff' | 'admin'

export type User = {
  id: string
  name: string
  email: string
  role: Role
}

export type DemoAccount = User & { password: string }
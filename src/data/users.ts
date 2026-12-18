import type { DemoAccount } from '../types/user'

// Demo-only accounts. There is no real security without a backend.
export const demoAccounts: DemoAccount[] = [
  { id: 'u1', name: 'Ada Customer', email: 'customer@orderhub.test', password: 'Demo1234!', role: 'customer' },
  { id: 'u2', name: 'Sam Staff', email: 'staff@orderhub.test', password: 'Demo1234!', role: 'staff' },
  { id: 'u3', name: 'Amaka Admin', email: 'admin@orderhub.test', password: 'Demo1234!', role: 'admin' },
]
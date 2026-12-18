import type { ReactNode } from 'react'
import { QueryClientProvider } from '@tanstack/react-query'
import { CartProvider } from '../features/cart'
import { queryClient } from './query-client'

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>{children}</CartProvider>
    </QueryClientProvider>
  )
}
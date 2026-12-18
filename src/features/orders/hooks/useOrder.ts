import { useQuery } from '@tanstack/react-query'
import { api } from '../../../lib/api'

export function useOrder(id: string) {
  return useQuery({ queryKey: ['orders', id], queryFn: () => api.getOrder(id), retry: false })
}
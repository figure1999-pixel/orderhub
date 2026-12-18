import { useQuery } from '@tanstack/react-query'
import { api } from '../../../lib/api'

export function useProducts() {
  return useQuery({ queryKey: ['products'], queryFn: api.getProducts })
}

export function useCategories() {
  return useQuery({ queryKey: ['categories'], queryFn: api.getCategories })
}

export function useProduct(id: string) {
  // A missing product won't appear on retry, so fail straight away.
  return useQuery({ queryKey: ['products', id], queryFn: () => api.getProduct(id), retry: false })
}
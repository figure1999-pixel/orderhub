import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '../../../lib/api'

export function usePlaceOrder() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: api.placeOrder,
    onSuccess: () => {
      // Stock changed and there is a new order, so refresh both lists.
      void queryClient.invalidateQueries({ queryKey: ['products'] })
      void queryClient.invalidateQueries({ queryKey: ['orders'] })
    },
  })
}
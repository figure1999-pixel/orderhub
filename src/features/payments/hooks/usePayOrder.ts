import { useCallback } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { api } from '../../../lib/api'
import { openPaystack } from '../../../lib/paystack'
import type { Order } from '../../../types/order'
import type { PaymentResult } from '../types/payment'

// Opens the Paystack popup for an order. The promise always resolves, never rejects.
export function usePayOrder() {
  const queryClient = useQueryClient()

  return useCallback(
    (order: Order) =>
      new Promise<PaymentResult>((resolve) => {
        // A fresh reference per attempt, because Paystack rejects a reused one.
        const reference = `${order.id}-${Date.now()}`

        async function recordPayment(paidReference: string) {
          try {
            await api.markOrderPaid(order.id, paidReference)
            await queryClient.invalidateQueries({ queryKey: ['orders'] })
            resolve({ status: 'paid' })
          } catch {
            resolve({
              status: 'error',
              message: `Your payment went through (reference ${paidReference}) but we couldn't update your order. Please contact us with this reference.`,
            })
          }
        }

        try {
          openPaystack({
            email: order.email,
            amountKobo: order.totalKobo,
            reference,
            onSuccess: (paidReference) => void recordPayment(paidReference),
            onCancel: () => resolve({ status: 'cancelled' }),
            onError: (message) => resolve({ status: 'error', message }),
          })
        } catch {
          resolve({
            status: 'error',
            message: "We couldn't open the payment window. Please try again.",
          })
        }
      }),
    [queryClient],
  )
}
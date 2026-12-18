import Paystack from '@paystack/inline-js'
import type { PayOptions } from '../features/payments/types/payment'

export function openPaystack({
  email,
  amountKobo,
  reference,
  onSuccess,
  onCancel,
  onError,
}: PayOptions) {
  const key = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY as string | undefined
  if (!key) {
    onError('Payments are not set up yet. Add VITE_PAYSTACK_PUBLIC_KEY to your .env file.')
    return
  }

  new Paystack().newTransaction({
    key,
    email,
    amount: amountKobo,
    currency: 'NGN',
    reference,
    onSuccess: (transaction) => onSuccess(transaction.reference),
    onCancel,
    onError: (error) => onError(error.message),
  })
}
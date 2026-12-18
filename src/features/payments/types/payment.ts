export type PaymentResult =
  | { status: 'paid' }
  | { status: 'cancelled' }
  | { status: 'error'; message: string }

export type PayOptions = {
  email: string
  amountKobo: number
  reference: string
  onSuccess: (reference: string) => void
  onCancel: () => void
  onError: (message: string) => void
}
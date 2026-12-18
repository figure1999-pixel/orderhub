import type { PaymentResult } from '../types/payment'

export function PaymentNotice({ result }: { result: PaymentResult }) {
  if (result.status === 'paid') {
    return (
      <p role="status" className="rounded border border-green-200 bg-green-50 p-3 text-green-900">
        Payment received. Thank you!
      </p>
    )
  }

  const text =
    result.status === 'cancelled'
      ? "Payment wasn't completed. Your order is saved, so you can pay whenever you're ready."
      : result.message

  return (
    <p role="alert" className="rounded border border-amber-300 bg-amber-50 p-3 text-amber-900">
      {text}
    </p>
  )
}
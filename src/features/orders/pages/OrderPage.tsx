import { Link, useLocation, useParams } from 'react-router-dom'
import { ErrorState } from '../../../components/ui/ErrorState'
import { Loader } from '../../../components/ui/Loader'
import { formatNaira } from '../../../lib/currency'
import { PayButton, PaymentNotice, type PaymentResult } from '../../payments'
import { useOrder } from '../hooks/useOrder'

export function OrderPage() {
  const { id = '' } = useParams()
  const { data: order, isPending, error, refetch } = useOrder(id)
  const paymentResult = (useLocation().state as { paymentResult?: PaymentResult } | null)
    ?.paymentResult

  if (isPending) return <Loader label="Loading your order…" />

  if (error) {
    const notFound = error.message === 'Order not found'
    return (
      <ErrorState
        message={notFound ? "That order doesn't exist." : "We couldn't load this order."}
        onRetry={notFound ? undefined : () => void refetch()}
      />
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Order {order.id}</h1>
      {paymentResult && (
        <div className="mt-4">
          <PaymentNotice result={paymentResult} />
        </div>
      )}
      <p className="mt-2">Status: {order.status}</p>
      <p className="mt-1">Total: {formatNaira(order.totalKobo)}</p>
      {order.status === 'PENDING' && <PayButton order={order} />}
      <Link to="/products" className="mt-6 inline-block text-primary underline">
        Continue shopping
      </Link>
    </div>
  )
}
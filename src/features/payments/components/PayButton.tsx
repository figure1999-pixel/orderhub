import { useState } from 'react'
import { formatNaira } from '../../../lib/currency'
import type { Order } from '../../../types/order'
import { usePayOrder } from '../hooks/usePayOrder'

export function PayButton({ order }: { order: Order }) {
  const pay = usePayOrder()
  const [paying, setPaying] = useState(false)
  const [message, setMessage] = useState('')

  async function handleClick() {
    setPaying(true)
    setMessage('')
    const result = await pay(order)
    setPaying(false)
    if (result.status === 'cancelled') setMessage("Payment wasn't completed.")
    if (result.status === 'error') setMessage(result.message)
  }

  return (
    <div className="mt-6">
      <button
        type="button"
        disabled={paying}
        onClick={() => void handleClick()}
        className="rounded bg-primary px-5 py-3 font-semibold text-white hover:bg-primary-dark disabled:bg-gray-300 disabled:text-gray-600"
      >
        {paying ? 'Opening payment…' : `Pay ${formatNaira(order.totalKobo)}`}
      </button>
      {message && (
        <p role="alert" className="mt-2 text-red-700">
          {message}
        </p>
      )}
    </div>
  )
}
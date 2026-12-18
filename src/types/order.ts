import type { DeliveryMethod } from '../lib/constants'

export type OrderStatus =
  | 'PENDING'
  | 'PAID'
  | 'PREPARING'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED'

export type OrderItem = {
  productId: string
  name: string
  unitPriceKobo: number
  quantity: number
}

export type Order = {
  id: string
  customerName: string
  email: string
  phone: string
  address: string
  deliveryMethod: DeliveryMethod
  items: OrderItem[]
  totalKobo: number
  status: OrderStatus
  createdAt: string
  paymentReference?: string
}

export type NewOrder = Omit<Order, 'id' | 'items' | 'totalKobo' | 'status' | 'createdAt' | 'paymentReference'> & {
  items: { productId: string; quantity: number }[]
}
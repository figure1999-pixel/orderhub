import { mockOrders } from '../data/mock-orders'
import { products as seedProducts } from '../data/products'
import { getTotals } from '../features/cart'
import type { NewOrder, Order, OrderStatus } from '../types/order'
import type { Product } from '../types/products'
import { load, save } from './storage'

const KEYS = { products: 'orderhub.products', orders: 'orderhub.orders' }
const LATENCY_MS = import.meta.env.MODE === 'test' ? 0 : 300

const wait = () => new Promise((resolve) => setTimeout(resolve, LATENCY_MS))
const readProducts = () => load<Product[]>(KEYS.products, seedProducts)
const readOrders = () => load<Order[]>(KEYS.orders, mockOrders)

export const api = {
  async getProducts(): Promise<Product[]> {
    await wait()
    return readProducts()
  },

  async getProduct(id: string): Promise<Product> {
    await wait()
    const product = readProducts().find((p) => p.id === id)
    if (!product) throw new Error('Product not found')
    return product
  },

  async getCategories(): Promise<string[]> {
    await wait()
    return [...new Set(readProducts().map((p) => p.category))]
  },

  async getOrders(): Promise<Order[]> {
    await wait()
    return [...readOrders()].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  },

  async getOrder(id: string): Promise<Order> {
    await wait()
    const order = readOrders().find((o) => o.id === id)
    if (!order) throw new Error('Order not found')
    return order
  },

  async placeOrder(input: NewOrder): Promise<Order> {
    await wait()
    const { items, ...customer } = input
    if (items.length === 0) throw new Error('Cart is empty')

    const products = readProducts()
    const lines = items.map(({ productId, quantity }) => {
      const product = products.find((p) => p.id === productId)
      if (!product) throw new Error('Product not found')
      if (quantity < 1 || quantity > product.stock) {
        throw new Error(`Not enough stock for ${product.name}`)
      }
      return { product, quantity }
    })

    const orders = readOrders()
    const order: Order = {
      id: `ORD-${1001 + orders.length}`,
      ...customer,
      items: lines.map(({ product, quantity }) => ({
        productId: product.id,
        name: product.name,
        unitPriceKobo: product.priceKobo,
        quantity,
      })),
      totalKobo: getTotals(lines, customer.deliveryMethod).totalKobo,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    }

    save(
      KEYS.products,
      products.map((p) => {
        const line = lines.find((l) => l.product.id === p.id)
        return line ? { ...p, stock: p.stock - line.quantity } : p
      }),
    )
    save(KEYS.orders, [...orders, order])
    return order
  },

  async markOrderPaid(id: string, reference: string): Promise<Order> {
    await wait()
    const orders = readOrders()
    const order = orders.find((o) => o.id === id)
    if (!order) throw new Error('Order not found')
    // Already recorded: do nothing a second time.
    if (order.paymentReference) return order
    if (order.status !== 'PENDING') throw new Error('This order can no longer be paid')

    const updated: Order = { ...order, status: 'PAID', paymentReference: reference }
    save(
      KEYS.orders,
      orders.map((o) => (o.id === id ? updated : o)),
    )
    return updated
  },

  async updateOrderStatus(id: string, status: OrderStatus): Promise<Order> {
    await wait()
    const orders = readOrders()
    const order = orders.find((o) => o.id === id)
    if (!order) throw new Error('Order not found')
    const updated = { ...order, status }
    save(
      KEYS.orders,
      orders.map((o) => (o.id === id ? updated : o)),
    )
    return updated
  },
}
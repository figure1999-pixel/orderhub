import { api } from './api'

const customer = {
  customerName: 'Ada Okafor',
  email: 'ada@example.com',
  phone: '08012345678',
  address: '1 Allen Avenue, Ikeja',
  deliveryMethod: 'delivery' as const,
}

beforeEach(() => localStorage.clear())

describe('products', () => {
  it('lists products and categories', async () => {
    expect((await api.getProducts()).length).toBeGreaterThanOrEqual(20)
    expect(await api.getCategories()).toContain('Grains')
  })
  it('rejects an unknown product id', async () => {
    await expect(api.getProduct('nope')).rejects.toThrow('Product not found')
  })
})

describe('placeOrder', () => {
  it('creates a pending order with a server-calculated total', async () => {
    const order = await api.placeOrder({ ...customer, items: [{ productId: 'rice-5kg', quantity: 2 }] })
    expect(order.status).toBe('PENDING')
    expect(order.totalKobo).toBe(2192500)
    expect(order.items[0].unitPriceKobo).toBe(950000)
    expect(await api.getOrder(order.id)).toEqual(order)
  })
  it('reduces stock', async () => {
    await api.placeOrder({ ...customer, items: [{ productId: 'rice-5kg', quantity: 2 }] })
    expect((await api.getProduct('rice-5kg')).stock).toBe(38)
  })
  it('rejects more than the available stock and changes nothing', async () => {
    await expect(
      api.placeOrder({ ...customer, items: [{ productId: 'spinach-bunch', quantity: 5 }] }),
    ).rejects.toThrow('Not enough stock')
    expect((await api.getProduct('spinach-bunch')).stock).toBe(4)
    expect(await api.getOrders()).toHaveLength(10)
  })
  it('rejects an empty cart and unknown products', async () => {
    await expect(api.placeOrder({ ...customer, items: [] })).rejects.toThrow('Cart is empty')
    await expect(
      api.placeOrder({ ...customer, items: [{ productId: 'nope', quantity: 1 }] }),
    ).rejects.toThrow('Product not found')
  })
})

describe('orders', () => {
  it('lists the newest orders first', async () => {
    const orders = await api.getOrders()
    expect(orders).toHaveLength(10)
    expect(orders[0].createdAt >= orders[9].createdAt).toBe(true)
  })
  it('updates and persists an order status', async () => {
    await api.updateOrderStatus('ORD-1009', 'PAID')
    expect((await api.getOrder('ORD-1009')).status).toBe('PAID')
  })
  it('rejects an unknown order id', async () => {
    await expect(api.updateOrderStatus('nope', 'PAID')).rejects.toThrow('Order not found')
  })
})

describe('markOrderPaid', () => {
  it('marks a pending order as paid and stores the reference', async () => {
    const order = await api.markOrderPaid('ORD-1009', 'ref-1')
    expect(order.status).toBe('PAID')
    expect(order.paymentReference).toBe('ref-1')
    expect((await api.getOrder('ORD-1009')).status).toBe('PAID')
  })
  it('does nothing the second time, so a payment is never recorded twice', async () => {
    await api.markOrderPaid('ORD-1009', 'ref-1')
    const again = await api.markOrderPaid('ORD-1009', 'ref-2')
    expect(again.paymentReference).toBe('ref-1')
  })
  it('rejects an order that cannot be paid', async () => {
    await expect(api.markOrderPaid('ORD-1004', 'ref-1')).rejects.toThrow('can no longer be paid')
  })
  it('rejects an unknown order', async () => {
    await expect(api.markOrderPaid('nope', 'ref-1')).rejects.toThrow('Order not found')
  })
})

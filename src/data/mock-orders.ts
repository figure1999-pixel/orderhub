import { getTotals } from '../features/cart'
import type { Order, OrderStatus } from '../types/order'
import { products } from './products'

const DAY_MS = 86_400_000

function seedOrder(
  n: number,
  customerName: string,
  lines: [string, number][],
  status: OrderStatus,
  daysAgo: number,
): Order {
  const cartLines = lines.map(([id, quantity]) => ({
    product: products.find((p) => p.id === id)!,
    quantity,
  }))
  return {
    id: `ORD-${1000 + n}`,
    customerName,
    email: `${customerName.split(' ')[0].toLowerCase()}@example.com`,
    phone: '08012345678',
    address: '12 Admiralty Way, Lekki, Lagos',
    deliveryMethod: 'delivery',
    items: cartLines.map(({ product, quantity }) => ({
      productId: product.id,
      name: product.name,
      unitPriceKobo: product.priceKobo,
      quantity,
    })),
    totalKobo: getTotals(cartLines, 'delivery').totalKobo,
    status,
    createdAt: new Date(Date.now() - daysAgo * DAY_MS).toISOString(),
  }
}

export const mockOrders: Order[] = [
  seedOrder(1, 'Ada Okafor', [['rice-5kg', 1], ['beans-2kg', 2]], 'DELIVERED', 9),
  seedOrder(2, 'Tunde Bello', [['garri-2kg', 3]], 'DELIVERED', 8),
  seedOrder(3, 'Chioma Eze', [['tomatoes-1kg', 2], ['onions-1kg', 1]], 'DELIVERED', 6),
  seedOrder(4, 'Ibrahim Musa', [['water-12pack', 2]], 'CANCELLED', 5),
  seedOrder(5, 'Ngozi Obi', [['plantain-bunch', 1], ['bananas-6', 2]], 'OUT_FOR_DELIVERY', 3),
  seedOrder(6, 'Emeka Nwosu', [['malt-6pack', 1], ['zobo-1l', 2]], 'PREPARING', 2),
  seedOrder(7, 'Fatima Yusuf', [['crayfish-200g', 1], ['curry-100g', 2]], 'PAID', 2),
  seedOrder(8, 'Segun Adeyemi', [['rice-5kg', 2]], 'PAID', 1),
  seedOrder(9, 'Bisi Alade', [['orange-juice-1l', 2]], 'PENDING', 1),
  seedOrder(10, 'Kelechi Okoro', [['seasoning-cubes', 2], ['thyme-50g', 1]], 'PENDING', 0),
]
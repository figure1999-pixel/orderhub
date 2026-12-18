export const VAT_RATE = 0.075

export const DELIVERY_FEES_KOBO = { pickup: 0, delivery: 150_000 } as const

export type DeliveryMethod = keyof typeof DELIVERY_FEES_KOBO
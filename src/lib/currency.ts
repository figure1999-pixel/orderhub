import { VAT_RATE } from './constants'

export function formatNaira(kobo: number): string {
  return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(kobo / 100)
}

export function toKobo(naira: number): number {
  return Math.round(naira * 100)
}

export function addVat(kobo: number, rate = VAT_RATE): number {
  return Math.round(kobo * (1 + rate))
}
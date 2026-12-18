import { addVat, formatNaira, toKobo } from './currency'

describe('formatNaira', () => {
  it('formats kobo as naira', () => {
    expect(formatNaira(450000)).toBe('₦4,500.00')
  })
  it('handles zero and large values', () => {
    expect(formatNaira(0)).toBe('₦0.00')
    expect(formatNaira(123456789000)).toBe('₦1,234,567,890.00')
  })
})

describe('toKobo', () => {
  it('converts naira to kobo', () => {
    expect(toKobo(4500)).toBe(450000)
  })
  it('avoids floating point errors', () => {
    expect(toKobo(19.99)).toBe(1999)
  })
})

describe('addVat', () => {
  it('adds 7.5% by default', () => {
    expect(addVat(100000)).toBe(107500)
  })
  it('rounds to whole kobo', () => {
    expect(addVat(33333)).toBe(35833)
  })
  it('handles zero and large values', () => {
    expect(addVat(0)).toBe(0)
    expect(addVat(1_000_000_000)).toBe(1_075_000_000)
  })
})
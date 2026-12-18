import type { ReactNode } from 'react'
import { act, renderHook } from '@testing-library/react'
import { rice } from '../../../test/fixtures'
import { useCart } from '../hooks/useCart'
import { CartProvider } from './CartProvider'

const wrapper = ({ children }: { children: ReactNode }) => <CartProvider>{children}</CartProvider>

beforeEach(() => localStorage.clear())

describe('CartProvider', () => {
  it('starts empty', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    expect(result.current.count).toBe(0)
    expect(result.current.subtotalKobo).toBe(0)
  })

  it('adds items and updates count and subtotal', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    act(() => result.current.add(rice, 2))
    expect(result.current.count).toBe(2)
    expect(result.current.subtotalKobo).toBe(1000000)
  })

  it('changes quantity and removes items', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    act(() => result.current.add(rice))
    act(() => result.current.setQuantity('rice', 4))
    expect(result.current.count).toBe(4)
    act(() => result.current.remove('rice'))
    expect(result.current.cart).toEqual([])
  })

  it('keeps the cart after a reload', () => {
    const first = renderHook(() => useCart(), { wrapper })
    act(() => first.result.current.add(rice, 3))
    first.unmount()
    const second = renderHook(() => useCart(), { wrapper })
    expect(second.result.current.count).toBe(3)
  })

  it('throws when used outside the provider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => renderHook(() => useCart())).toThrow('useCart must be used inside CartProvider')
    vi.restoreAllMocks()
  })

  it('clears the cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    act(() => result.current.add(rice, 2))
    act(() => result.current.clear())
    expect(result.current.cart).toEqual([])
  })
})
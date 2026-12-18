import { openPaystack } from './paystack'

const newTransaction = vi.hoisted(() => vi.fn())
vi.mock('@paystack/inline-js', () => ({
  default: class {
    newTransaction = newTransaction
  },
}))

const callbacks = () => ({ onSuccess: vi.fn(), onCancel: vi.fn(), onError: vi.fn() })
const details = { email: 'ada@example.com', amountKobo: 500000, reference: 'ORD-1-1' }

beforeEach(() => newTransaction.mockClear())
afterEach(() => vi.unstubAllEnvs())

describe('openPaystack', () => {
  it('reports a missing public key instead of opening the popup', () => {
    vi.stubEnv('VITE_PAYSTACK_PUBLIC_KEY', '')
    const cb = callbacks()
    openPaystack({ ...details, ...cb })
    expect(cb.onError).toHaveBeenCalledWith(expect.stringContaining('VITE_PAYSTACK_PUBLIC_KEY'))
    expect(newTransaction).not.toHaveBeenCalled()
  })

  it('opens the popup with the amount in kobo', () => {
    vi.stubEnv('VITE_PAYSTACK_PUBLIC_KEY', 'pk_test_abc')
    openPaystack({ ...details, ...callbacks() })
    expect(newTransaction).toHaveBeenCalledWith(
      expect.objectContaining({
        key: 'pk_test_abc',
        email: 'ada@example.com',
        amount: 500000,
        currency: 'NGN',
        reference: 'ORD-1-1',
      }),
    )
  })

  it('passes the popup results back', () => {
    vi.stubEnv('VITE_PAYSTACK_PUBLIC_KEY', 'pk_test_abc')
    const cb = callbacks()
    openPaystack({ ...details, ...cb })
    const options = newTransaction.mock.calls[0][0]
    options.onSuccess({ reference: 'ref-1' })
    options.onCancel()
    options.onError({ message: 'boom' })
    expect(cb.onSuccess).toHaveBeenCalledWith('ref-1')
    expect(cb.onCancel).toHaveBeenCalled()
    expect(cb.onError).toHaveBeenCalledWith('boom')
  })
})
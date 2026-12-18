import { ValidationError } from 'yup'
import { checkoutSchema } from './checkoutSchema'

const valid = {
  customerName: 'Ada Okafor',
  email: 'ada@example.com',
  phone: '08012345678',
  deliveryMethod: 'delivery',
  address: '12 Admiralty Way, Lekki',
}

function errorsFor(overrides: object): string[] {
  try {
    checkoutSchema.validateSync({ ...valid, ...overrides }, { abortEarly: true })
    return []
  } catch (error) {
    return (error as ValidationError).errors
  }
}

describe('checkoutSchema', () => {
  it('accepts valid details', () => {
    expect(errorsFor({})).toEqual([])
  })

  it.each(['08012345678', '+2348012345678', '2348012345678', '07031234567', '09012345678'])(
    'accepts the phone number %s',
    (phone) => {
      expect(errorsFor({ phone })).toEqual([])
    },
  )

  it.each(['12345', '0801234567', '080123456789', '06012345678', 'abcdefghijk'])(
    'rejects the phone number %s',
    (phone) => {
      expect(errorsFor({ phone })).toEqual(['Enter a valid Nigerian phone number'])
    },
  )

  it('requires a name', () => {
    expect(errorsFor({ customerName: '   ' })).toEqual(['Enter your full name'])
  })

  it('rejects a bad email', () => {
    expect(errorsFor({ email: 'ada@' })).toEqual(['Enter a valid email address'])
    expect(errorsFor({ email: '' })).toEqual(['Enter your email address'])
  })

  it('requires a long enough address for delivery', () => {
    expect(errorsFor({ address: '' })).toEqual(['Enter your delivery address'])
    expect(errorsFor({ address: 'Lagos' })).toEqual(['Address is too short'])
  })

  it('does not need an address for pickup', () => {
    expect(errorsFor({ deliveryMethod: 'pickup', address: '' })).toEqual([])
  })
})
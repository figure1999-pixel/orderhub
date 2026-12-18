import { object, string } from 'yup'
import type { DeliveryMethod } from '../../../lib/constants'

export type CheckoutValues = {
  customerName: string
  email: string
  phone: string
  deliveryMethod: DeliveryMethod
  address: string
}

// 0801…, +234801… or 234801… (mobile numbers starting 070, 080, 081, 090, 091)
const NIGERIAN_PHONE = /^(\+?234|0)[789][01]\d{8}$/

export const checkoutSchema = object({
  customerName: string().trim().required('Enter your full name'),
  email: string()
    .trim()
    .required('Enter your email address')
    .email('Enter a valid email address'),
  phone: string()
    .trim()
    .required('Enter your phone number')
    .matches(NIGERIAN_PHONE, 'Enter a valid Nigerian phone number'),
  deliveryMethod: string().oneOf(['pickup', 'delivery']).required(),
  address: string()
    .trim()
    .when('deliveryMethod', {
      is: 'delivery',
      then: (schema) =>
        schema.required('Enter your delivery address').min(10, 'Address is too short'),
    }),
})
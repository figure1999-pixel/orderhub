import { Form, Formik, type FormikHelpers } from 'formik'
import { useNavigate } from 'react-router-dom'
import { FormField } from '../../../components/ui/FormField'
import { useCart } from '../../cart'
import { usePayOrder } from '../../payments'
import { usePlaceOrder } from '../hooks/usePlaceOrder'
import { checkoutSchema, type CheckoutValues } from '../validation/checkoutSchema'
import { CheckoutSummary } from './CheckoutSummary'
import { DeliveryMethodField } from './DeliveryMethodField'

const initialValues: CheckoutValues = {
  customerName: '',
  email: '',
  phone: '',
  deliveryMethod: 'delivery',
  address: '',
}

export function CheckoutForm() {
  const { cart, clear } = useCart()
  const placeOrder = usePlaceOrder()
  const pay = usePayOrder()
  const navigate = useNavigate()

  async function submit(values: CheckoutValues, { setStatus }: FormikHelpers<CheckoutValues>) {
    setStatus(null)
    try {
      const order = await placeOrder.mutateAsync({
        customerName: values.customerName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        deliveryMethod: values.deliveryMethod,
        address: values.deliveryMethod === 'delivery' ? values.address.trim() : '',
        items: cart.map(({ product, quantity }) => ({ productId: product.id, quantity })),
      })
      const result = await pay(order)
      // The order exists now, so always leave this page. An unpaid order can be paid
      // from the order page, which avoids creating a duplicate order here.
      await navigate(`/orders/${order.id}`, { state: { paymentResult: result } })
      clear()
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Something went wrong. Please try again.')
    }
  }

  return (
    <Formik initialValues={initialValues} validationSchema={checkoutSchema} onSubmit={submit}>
      {({ values, status, isSubmitting }) => (
        <Form noValidate className="grid gap-8 lg:grid-cols-[1fr_20rem]">
          <div className="space-y-4">
            <FormField name="customerName" label="Full name" autoComplete="name" />
            <FormField name="email" label="Email" type="email" autoComplete="email" />
            <FormField
              name="phone"
              label="Phone number"
              type="tel"
              autoComplete="tel"
              placeholder="08012345678"
            />
            <DeliveryMethodField />
            {values.deliveryMethod === 'delivery' && (
              <FormField
                name="address"
                label="Delivery address"
                as="textarea"
                autoComplete="street-address"
              />
            )}
          </div>
          <div className="h-fit space-y-4">
            <CheckoutSummary cart={cart} method={values.deliveryMethod} />
            {status && (
              <p role="alert" className="rounded border border-red-200 bg-red-50 p-3 text-red-800">
                {status}
              </p>
            )}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded bg-primary px-4 py-3 font-semibold text-white hover:bg-primary-dark disabled:bg-gray-300 disabled:text-gray-600"
            >
              {isSubmitting ? 'Processing…' : 'Place order and pay'}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  )
}
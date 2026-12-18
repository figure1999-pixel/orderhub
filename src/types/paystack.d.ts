declare module '@paystack/inline-js' {
  type Options = {
    key: string
    email: string
    amount: number
    currency?: string
    reference?: string
    onSuccess?: (transaction: { reference: string }) => void
    onCancel?: () => void
    onError?: (error: { message: string }) => void
  }

  export default class Paystack {
    newTransaction(options: Options): unknown
  }
}
export enum OrderStatus {
  PENDING = 'pending',
  UNDER_FULFILLMENT = 'under_fulfillment',
  HANDLED_TO_COURIER = 'handled_to_courier',
  SHIPPING = 'shipping_in_progress',
  SHIPPED = 'shipped',
  FINISHED = 'finished',
  PAID = 'is_paid',
  CANCELED = 'canceled'
}

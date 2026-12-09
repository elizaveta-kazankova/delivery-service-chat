import { BaseEntity } from './base-entity';
import { Exclude, Expose, Type } from 'class-transformer';
import { Currency, DTOGroup, OrderStatus } from '@enums';
import { DateTime } from 'luxon';
import { TransformDate } from '@utils';
import { CartItem } from './cart-item';
import { User } from './user';
import { PaymentIntent } from './payment';

export class Order extends BaseEntity {
  @Expose({ groups: [DTOGroup.MAIN, DTOGroup.UPDATE] })
  public status: OrderStatus;

  @Expose({ name: 'location_name', groups: [DTOGroup.MAIN] })
  public locationName: string;

  @TransformDate()
  @Expose({ name: 'shipping_date', groups: [DTOGroup.MAIN] })
  public shippingDate: DateTime;

  @Expose({ name: 'shipping_price', groups: [DTOGroup.MAIN] })
  public shippingPrice: number;

  @Expose({ groups: [DTOGroup.MAIN] })
  public note: string;

  @Expose({ name: 'yacht_name', groups: [DTOGroup.MAIN] })
  public yachtName: string;

  @Expose({ name: 'yacht_length', groups: [DTOGroup.MAIN] })
  public yachtLength: string;

  @Expose({ groups: [DTOGroup.MAIN] })
  public vat: number;

  @Type(() => User)
  @Expose({ groups: [DTOGroup.MAIN] })
  public customer: User;

  @Type(() => CartItem)
  @Expose({ groups: [DTOGroup.MAIN] })
  public cart: Array<CartItem>;

  @Expose({ name: 'currency_id', groups: [DTOGroup.MAIN] })
  public currencyID: Currency;

  @Type(() => PaymentIntent)
  @Expose({ name: 'payment_intent', groups: [DTOGroup.MAIN] })
  public paymentIntent: PaymentIntent;

  @Expose({ groups: [DTOGroup.MAIN] })
  public longitude: number;

  @Expose({ groups: [DTOGroup.MAIN] })
  public latitude: number;

  @Exclude()
  public get productsPrice(): number {
    return this.cart.reduce((result, current) => result + (current.product?.price ?? 0) * current.count, 0);
  }

  @Exclude()
  public get vatValue(): number {
    return (this.productsPrice * this.vat) / 100;
  }

  @Exclude()
  public get summary(): number {
    return this.productsPrice + this.shippingPrice + this.vatValue;
  }

  @Exclude()
  public get isPending(): boolean {
    return this.status === OrderStatus.PENDING;
  }

  @Exclude()
  public get isFulfilling(): boolean {
    return this.status === OrderStatus.UNDER_FULFILLMENT;
  }

  constructor(model: Partial<Order> = {}) {
    super(model);

    Object.assign(this, model);
  }
}

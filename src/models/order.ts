import { BaseEntity } from './base-entity';
import { Exclude, Expose, Type } from 'class-transformer';
import { Currency, DTOGroup } from '@enums';
import { DateTime } from 'luxon';
import { TransformDate } from '@utils';
import { CartItem } from './cart-item';
import { User } from './user';

export class Order extends BaseEntity {
  @Expose({ name: 'location_name', groups: [DTOGroup.MAIN] })
  public locationName: string;

  @TransformDate()
  @Expose({ name: 'shipping_date', groups: [DTOGroup.MAIN] })
  public shippingDate: DateTime;

  @Expose({ name: 'shipping_price', groups: [DTOGroup.MAIN] })
  public shippingPrice: number;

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

  constructor(model: Partial<Order> = {}) {
    super(model);

    Object.assign(this, model);
  }
}
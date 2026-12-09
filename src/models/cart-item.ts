import { Expose, Type } from 'class-transformer';
import { BaseEntity } from './base-entity';
import { Product } from './product';

export class CartItem extends BaseEntity {
  @Expose({ name: 'product_id' })
  public productID: number;

  @Type(() => Product)
  @Expose()
  public product: Product;

  @Expose()
  public count: number;

  constructor(model: Partial<CartItem> = {}) {
    super(model);
    Object.assign(this, model);
  }
}

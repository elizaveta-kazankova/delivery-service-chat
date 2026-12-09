import { BaseEntity } from '../base-entity';
import { Expose, Type } from 'class-transformer';
import { Currency, DTOGroup } from '@enums';
import { Media } from '../media';
import { Category } from '../category';
import { TransformEmptyString } from '@utils';

export class Product extends BaseEntity {
  @Expose({ name: 'media_ids', groups: [DTOGroup.CREATE, DTOGroup.UPDATE] })
  public mediaIDs: Array<number>;

  @Expose({ groups: [DTOGroup.MAIN, DTOGroup.CREATE, DTOGroup.UPDATE] })
  public name: string;

  @Expose({ name: 'delivery_hours', groups: [DTOGroup.MAIN, DTOGroup.CREATE, DTOGroup.UPDATE] })
  public deliveryHours: number;

  @Expose({ groups: [DTOGroup.MAIN, DTOGroup.CREATE, DTOGroup.UPDATE] })
  public description: string;

  @Expose({ name: 'category_id', groups: [DTOGroup.MAIN, DTOGroup.CREATE, DTOGroup.UPDATE] })
  public categoryID: number | null;

  @Expose({ name: 'type_id', groups: [DTOGroup.MAIN, DTOGroup.CREATE, DTOGroup.UPDATE] })
  public typeID: number | null;

  @TransformEmptyString()
  @Expose({ groups: [DTOGroup.MAIN, DTOGroup.CREATE, DTOGroup.UPDATE] })
  public variety: string | null;

  @Expose({ name: 'package_size_id', groups: [DTOGroup.MAIN, DTOGroup.CREATE, DTOGroup.UPDATE] })
  public packageSizeID: number | null;

  @Expose({ name: 'packaging_id', groups: [DTOGroup.MAIN, DTOGroup.CREATE, DTOGroup.UPDATE] })
  public packagingID: number | null;

  @Expose({ name: 'volume_id', groups: [DTOGroup.MAIN, DTOGroup.CREATE, DTOGroup.UPDATE] })
  public volumeID: number | null;

  @Expose({ name: 'country_id', groups: [DTOGroup.MAIN, DTOGroup.CREATE, DTOGroup.UPDATE] })
  public countryID: number | null;

  @TransformEmptyString()
  @Expose({ groups: [DTOGroup.MAIN, DTOGroup.CREATE, DTOGroup.UPDATE] })
  public vintage: string | null;

  @Expose({ groups: [DTOGroup.MAIN, DTOGroup.CREATE, DTOGroup.UPDATE] })
  public price: number | null;

  @Expose({ name: 'currency_id', groups: [DTOGroup.MAIN, DTOGroup.CREATE, DTOGroup.UPDATE] })
  public currencyID: Currency;

  @Expose({ groups: [DTOGroup.MAIN] })
  public count: number | null;

  @Type(() => Media)
  @Expose({ groups: [DTOGroup.MAIN] })
  public media: Array<Media>;

  @Type(() => Category)
  @Expose({ groups: [DTOGroup.MAIN] })
  public category: Category;

  constructor(model: Partial<Product> = {}) {
    super(model);

    Object.assign(this, model);
  }
}

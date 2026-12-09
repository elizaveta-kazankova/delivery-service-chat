import { Expose, Type } from 'class-transformer';
import { Currency, DTOGroup } from '@enums';
import { BaseEntity } from './base-entity';
import { Media } from './media';
import { Category } from './category';

export class Company extends BaseEntity {
  @Expose({ groups: [DTOGroup.MAIN, DTOGroup.UPDATE] })
  public name: string;

  @Expose({ groups: [DTOGroup.MAIN, DTOGroup.UPDATE] })
  public email: string;

  @Type(() => Number)
  @Expose({ name: 'photo_media_id', groups: [DTOGroup.MAIN, DTOGroup.UPDATE] })
  public photoMediaID: number;

  @Type(() => Number)
  @Expose({ name: 'cover_media_id', groups: [DTOGroup.MAIN, DTOGroup.UPDATE] })
  public coverMediaID: number;

  @Type(() => Number)
  @Expose({ name: 'categories_ids', groups: [DTOGroup.UPDATE] })
  public categoriesIDs: Array<number>;

  @Expose({ name: 'currency_id', groups: [DTOGroup.MAIN, DTOGroup.UPDATE] })
  public currencyID: Currency | null;

  @Type(() => Media)
  @Expose({ groups: [DTOGroup.MAIN] })
  public photo: Media;

  @Type(() => Media)
  @Expose({ groups: [DTOGroup.MAIN] })
  public cover: Media;

  @Type(() => Category)
  @Expose({ groups: [DTOGroup.MAIN] })
  public categories: Array<Category>;

  @Expose({ name: 'country_iso', groups: [DTOGroup.MAIN, DTOGroup.UPDATE] })
  public countryISO: string;

  @Expose({ name: 'work_time_start', groups: [DTOGroup.MAIN, DTOGroup.UPDATE] })
  public workTimeStart: string;

  @Expose({ name: 'work_time_end', groups: [DTOGroup.MAIN, DTOGroup.UPDATE] })
  public workTimeEnd: string;

  @Expose({ name: 'free_shipping_from', groups: [DTOGroup.MAIN, DTOGroup.UPDATE] })
  public freeShippingFrom: number | null;

  @Expose({ name: 'shipping_cost', groups: [DTOGroup.MAIN, DTOGroup.UPDATE] })
  public shippingCost: number | null;

  @Expose({ groups: [DTOGroup.MAIN, DTOGroup.UPDATE] })
  public vat: number | null;

  constructor(model: Partial<Company> = {}) {
    super(model);

    Object.assign(this, model);
  }
}

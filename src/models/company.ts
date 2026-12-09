import { Expose, Type } from 'class-transformer';
import { Currency, DTOGroup } from '@enums';
import { BaseEntity } from './base-entity';
import { Media } from './media';

export class Company extends BaseEntity {
  @Expose({ groups: [DTOGroup.MAIN] })
  public name: string;

  @Expose({ name: 'currency_id', groups: [DTOGroup.MAIN] })
  public currencyID: Currency | null;

  @Type(() => Media)
  @Expose({ groups: [DTOGroup.MAIN] })
  public photo: Media;

  constructor(model: Partial<Company> = {}) {
    super(model);

    Object.assign(this, model);
  }
}
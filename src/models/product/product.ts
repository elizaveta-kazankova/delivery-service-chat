import { BaseEntity } from '../base-entity';
import { Expose } from 'class-transformer';
import { DTOGroup } from '@enums';

export class Product extends BaseEntity {
  @Expose({ groups: [DTOGroup.MAIN] })
  public name: string;

  @Expose({ groups: [DTOGroup.MAIN] })
  public price: number | null;

  constructor(model: Partial<Product> = {}) {
    super(model);

    Object.assign(this, model);
  }
}
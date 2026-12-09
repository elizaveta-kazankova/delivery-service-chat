import { BaseEntity } from './base-entity';
import { Expose } from 'class-transformer';
import { DTOGroup } from '@enums';

export class ProductProperty extends BaseEntity {
  @Expose({ groups: [DTOGroup.MAIN] })
  public name: string;

  constructor(model: Partial<ProductProperty> = {}) {
    super(model);

    Object.assign(this, model);
  }
}

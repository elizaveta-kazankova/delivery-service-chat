import { BaseEntity } from './base-entity';
import { Expose } from 'class-transformer';
import { DTOGroup } from '@enums';

export class Media extends BaseEntity {
  @Expose({ groups: [DTOGroup.MAIN] })
  public name: string;

  @Expose({ groups: [DTOGroup.MAIN] })
  public link: string;

  constructor(model: Partial<Media> = {}) {
    super(model);

    Object.assign(this, model);
  }
}

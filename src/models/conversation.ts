import { BaseEntity } from './base-entity';
import { Expose, Type } from 'class-transformer';
import { DTOGroup } from '@enums';
import { User } from './user';

export class Conversation extends BaseEntity {
  @Type(() => User)
  @Expose({ groups: [DTOGroup.MAIN] })
  public customer: User;

  constructor(model: Partial<Conversation> = {}) {
    super(model);

    Object.assign(this, model);
  }
}
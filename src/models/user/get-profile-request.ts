import { Expose } from 'class-transformer';
import { UserRelation } from '@types';

export class GetProfileRequest {
  @Expose({ name: 'with', toPlainOnly: true })
  public relations: Array<UserRelation>;

  constructor(model: Partial<GetProfileRequest> = {}) {
    Object.assign(this, model);
  }
}

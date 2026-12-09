import { Expose } from 'class-transformer';
import { TransformBoolean } from '@utils';
import { BaseOrderBy } from '@types';

export class PaginationRequest<TRelation = null, TOrderBy = null> {
  @Expose({ toPlainOnly: true })
  public page: number;

  @Expose({ name: 'per_page', toPlainOnly: true })
  public perPage: number;

  @TransformBoolean()
  @Expose({ toPlainOnly: true })
  public all: boolean;

  @Expose({ toPlainOnly: true })
  public query: string;

  @Expose({ name: 'order_by', toPlainOnly: true })
  public orderBy: TOrderBy | BaseOrderBy;

  @TransformBoolean()
  @Expose({ toPlainOnly: true })
  public desc: boolean;

  @Expose({ name: 'with', toPlainOnly: true })
  public relations: Array<TRelation>;

  constructor(model: Partial<PaginationRequest<TRelation, TOrderBy>> = {}) {
    Object.assign(this, model);
  }
}

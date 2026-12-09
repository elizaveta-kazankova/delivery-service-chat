import { PaginationRequest } from '../pagination';
import { Expose } from 'class-transformer';
import { BaseOrderBy, MessageRelation } from '@types';

export class MessagePaginationRequest extends PaginationRequest<MessageRelation, BaseOrderBy> {
  @Expose({ name: 'conversation_id', toPlainOnly: true })
  public conversationID: number;

  constructor(model: Partial<MessagePaginationRequest> = {}) {
    super(model);

    Object.assign(this, model);
  }
}

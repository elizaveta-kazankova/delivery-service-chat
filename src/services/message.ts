import { BaseOrderBy, MessageRelation } from '@types';
import { Message, MessageFilters, MessagePaginationRequest, PaginationResponse } from '@models';
import { apiClient } from './api';
import { isUndefined, omitBy } from 'lodash';
import { instanceToPlain, plainToClassFromExist, plainToInstance } from 'class-transformer';
import { DTOGroup } from '@enums';

const endpoint = '/messages';

export class MessageService {
  public static async search({
    filters,
    ...params
  }: {
    page?: number;
    perPage?: number;
    desc?: boolean;
    orderBy?: BaseOrderBy;
    all?: boolean;
    relations?: Array<MessageRelation>;
    filters?: MessageFilters;
  } = {}): Promise<PaginationResponse<Message>> {
    const request = new MessagePaginationRequest({ ...filters, ...params });

    const response = await apiClient.get<PaginationResponse<Message>>(
      endpoint,
      omitBy(instanceToPlain<MessagePaginationRequest>(request), isUndefined)
    );

    return plainToClassFromExist(new PaginationResponse<Message>(Message), response, {
      groups: [DTOGroup.MAIN],
      strategy: 'excludeAll'
    });
  }

  public static async create(message: Message): Promise<Message> {
    const response = await apiClient.post<Message>(
      endpoint,
      omitBy(instanceToPlain(message, { groups: [DTOGroup.CREATE] }), isUndefined)
    );

    return plainToInstance(Message, response, { groups: [DTOGroup.MAIN], strategy: 'excludeAll' });
  }
}
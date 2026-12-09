import { Conversation } from '@models';
import { apiClient } from './api';
import { isUndefined, omitBy } from 'lodash';
import { plainToInstance } from 'class-transformer';
import { DTOGroup } from '@enums';
import { ConversationRelation } from '@types';

const endpoint = '/conversations';

export class ConversationService {
  public static async get(id: number, relations?: Array<ConversationRelation>): Promise<Conversation> {
    const response = await apiClient.get<Conversation>(`${endpoint}/${id}`, omitBy({ with: relations }, isUndefined));

    return plainToInstance(Conversation, response, {
      groups: [DTOGroup.MAIN],
      strategy: 'excludeAll'
    });
  }
}
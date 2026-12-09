import { Conversation, PaginationRequest, PaginationResponse } from '@models';
import { apiClient } from './api';
import { isUndefined, omitBy } from 'lodash';
import { instanceToPlain, plainToClassFromExist, plainToInstance } from 'class-transformer';
import { DTOGroup } from '@enums';
import { ConversationOrderBy, ConversationRelation } from '@types';
import { getMockConversation, mockConversations } from '../mocks/chat';

const endpoint = '/conversations';

/* TEMPORARY: mock switch for screenshotting the chat pages without a backend. Safe to remove. */
const USE_MOCK_DATA = true;

export class ConversationService {
  public static async search(
    params: {
      page?: number;
      perPage?: number;
      orderBy?: ConversationOrderBy;
      desc?: boolean;
      relations?: Array<ConversationRelation>;
    } = {}
  ): Promise<PaginationResponse<Conversation>> {
    if (USE_MOCK_DATA) {
      return Object.assign(new PaginationResponse<Conversation>(Conversation), {
        currentPage: 1,
        perPage: mockConversations.length,
        lastPage: 1,
        total: mockConversations.length,
        data: mockConversations
      });
    }

    const request = new PaginationRequest(params);

    const response = await apiClient.get<PaginationResponse<Conversation>>(
      endpoint,
      omitBy(instanceToPlain<PaginationRequest<ConversationRelation, ConversationOrderBy>>(request), isUndefined)
    );

    return plainToClassFromExist(new PaginationResponse<Conversation>(Conversation), response, {
      groups: [DTOGroup.MAIN],
      strategy: 'excludeAll'
    });
  }

  public static async get(id: number, relations?: Array<ConversationRelation>): Promise<Conversation> {
    if (USE_MOCK_DATA) {
      return getMockConversation(id) ?? mockConversations[0];
    }

    const response = await apiClient.get<Conversation>(`${endpoint}/${id}`, omitBy({ with: relations }, isUndefined));

    return plainToInstance(Conversation, response, {
      groups: [DTOGroup.MAIN],
      strategy: 'excludeAll'
    });
  }
}

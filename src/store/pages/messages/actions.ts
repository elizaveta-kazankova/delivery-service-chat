import { action, actionWithPayload } from '../../action-factory';
import { Conversation, Message, PaginationResponse } from '@models';

export class MessagesPageActions {
  public static resetState = action(
    '[Messages Page Actions] Reset state'
  );

  public static init = actionWithPayload<{ conversationID: number }>(
    '[Messages Page Actions] Init'
  );

  public static initForServer = actionWithPayload<{ conversationID: number }>(
    '[Messages Page Actions] Init for server'
  );

  public static loadConversation = action(
    '[Messages Page Actions] Load conversation '
  );

  public static loadConversationSuccess = actionWithPayload<{ data: Conversation }>(
    '[Messages Page Actions] Load conversation success'
  );

  public static loadConversationFailure = action(
    '[Messages Page Actions] Load conversation failure'
  );

  public static loadItems = action(
    '[Messages Page Actions] Load items'
  );

  public static loadItemsSuccess = actionWithPayload<{ response: PaginationResponse<Message> }>(
    '[Messages Page Actions] Load items success'
  );

  public static loadItemsFailure = action(
    '[Messages Page Actions] Load items failure'
  );

  public static loadNextPage = action(
    '[Messages Page Actions] Load next page'
  );

  public static createMessage = actionWithPayload<{ text: string }>(
    '[Messages Page Actions] Create Message'
  );

  public static createMessageSuccess = actionWithPayload<{ data: Message }>(
    '[Messages Page Actions] Create Message Success'
  );

  public static createMessageFailure = action(
    '[Messages Page Actions] Create Message Failure'
  );
}

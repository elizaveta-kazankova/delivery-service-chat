import { Action, createReducer } from 'deox';
import { MessagesPageState } from './state';
import { MessagesPageActions } from './actions';
import { instanceToPlain } from 'class-transformer';
import { DTOGroup } from '@enums';
import { BroadcastingActions } from '@store/broadcasting';

const initialState = new MessagesPageState();

const reducer = createReducer(initialState, (handleAction) => {
  return [
    handleAction(MessagesPageActions.resetState, () => initialState),
    handleAction([MessagesPageActions.init, MessagesPageActions.initForServer], (state, { payload }) => ({
      ...state,
      conversation: {
        id: payload.conversationID
      }
    })),
    handleAction(MessagesPageActions.loadConversationSuccess, (state, { payload }) => ({
      ...state,
      conversation: instanceToPlain(payload.data, { groups: [DTOGroup.MAIN] })
    })),
    handleAction(MessagesPageActions.loadItems, (state) => ({
      ...state,
      isLoading: true
    })),
    handleAction(MessagesPageActions.loadItemsSuccess, (state, { payload }) => ({
      ...state,
      items: state.items.concat(instanceToPlain(payload.response.data, { groups: [DTOGroup.MAIN] })),
      totalItems: payload.response.total,
      isLoading: false
    })),
    handleAction(MessagesPageActions.loadItemsFailure, (state) => ({
      ...state,
      isLoading: false
    })),
    handleAction(MessagesPageActions.loadNextPage, (state) => ({
      ...state,
      page: state.page + 1
    })),
    handleAction(MessagesPageActions.createMessage, (state) => ({
      ...state,
      isSubmitting: true
    })),
    handleAction(MessagesPageActions.createMessageSuccess, (state, { payload }) => ({
      ...state,
      isSubmitting: false,
      totalItems: state.totalItems + 1,
      items: [instanceToPlain(payload.data, { groups: [DTOGroup.MAIN] }), ...state.items]
    })),
    handleAction(BroadcastingActions.messageReceived, (state, { payload }) => ({
      ...state,
      totalItems: state.totalItems + 1,
      items: [instanceToPlain(payload.message, { groups: [DTOGroup.MAIN] }), ...state.items]
    })),
    handleAction(MessagesPageActions.createMessageFailure, (state) => ({
      ...state,
      isSubmitting: false
    }))
  ];
});

export function messagesPageReducer(state: MessagesPageState | undefined, action: Action<any>): MessagesPageState {
  return reducer(state, action);
}

import { SagaIterator } from 'redux-saga';
import { call, FixedTask, fork, put, select, takeLatest } from 'typed-redux-saga';
import { MessagesPageActions } from './actions';
import { ConversationService, MessageService, ToastService } from '@services';
import { MessagesPageSelectors } from './selectors';
import { Message, MessageFilters } from '@models';
import { Action } from 'deox';
import i18next from 'i18next';
import { i18n } from 'next-i18next.config';
import { getErrorPayload } from '@utils';
import { StatusCodes } from 'http-status-codes';
import Router from 'next/router';

export let loadItemsTask: FixedTask<typeof loadItems>;
export let loadConversationTask: FixedTask<typeof loadConversation>;

function* init(): SagaIterator {
  yield* put(MessagesPageActions.loadConversation());
  yield* put(MessagesPageActions.loadItems());
}

function* loadItems(): SagaIterator {
  const page = yield* select(MessagesPageSelectors.page);
  const conversation = yield* select(MessagesPageSelectors.conversation);

  try {
    const response = yield* call(MessageService.search, {
      page,
      perPage: 30,
      orderBy: 'created_at',
      desc: true,
      relations: ['sender'],
      filters: new MessageFilters({
        conversationID: conversation?.id
      })
    });

    yield* put(MessagesPageActions.loadItemsSuccess({ response }));
  } catch (error) {
    yield* put(MessagesPageActions.loadItemsFailure());
  }
}

function* loadConversation(): SagaIterator {
  const conversation = yield* select(MessagesPageSelectors.conversation);

  try {
    const data = yield* call(ConversationService.get, conversation.id, ['customer']);

    yield* put(MessagesPageActions.loadConversationSuccess({ data }));
  } catch (error) {
    if (process.browser && getErrorPayload(error)?.status === StatusCodes.NOT_FOUND) {
      yield* call(Router.push, '/404');
    }

    yield* put(MessagesPageActions.loadConversationFailure());
  }
}

function* initForServer(): SagaIterator {
  yield* call(function* () {
    loadItemsTask = yield* fork(loadItems);
  });
  yield* call(function* () {
    loadConversationTask = yield* fork(loadConversation);
  });
}

function* loadNextPage(): SagaIterator {
  yield* put(MessagesPageActions.loadItems());
}

function* createMessage({ payload }: Action<string, typeof MessagesPageActions.createMessage.payload>): SagaIterator {
  const conversation = yield* select(MessagesPageSelectors.conversation);

  try {
    const data = yield* call(
      MessageService.create,
      new Message({
        ...payload,
        conversationID: conversation.id
      })
    );

    yield* put(MessagesPageActions.createMessageSuccess({ data }));
  } catch (error) {
    yield* put(MessagesPageActions.createMessageFailure());
  }
}

function* createMessageFailure(): SagaIterator {
  const t = i18next?.getFixedT(i18n.defaultLocale, 'pages:messages');

  if (t) {
    yield* call(ToastService.show, t('ERRORS.TEXT_CREATE_MESSAGE_ERROR'), 'error');
  }
}

export default function* messagesPage(): SagaIterator {
  yield* takeLatest(MessagesPageActions.init, init);
  yield* takeLatest(MessagesPageActions.initForServer, initForServer);
  yield* takeLatest(MessagesPageActions.loadConversation, loadConversation);
  yield* takeLatest(MessagesPageActions.loadItems, loadItems);
  yield* takeLatest(MessagesPageActions.loadNextPage, loadNextPage);
  yield* takeLatest(MessagesPageActions.createMessage, createMessage);
  yield* takeLatest(MessagesPageActions.createMessageFailure, createMessageFailure);
}

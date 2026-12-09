import { BroadcastingActions } from './actions';
import { CookieService, broadcastingService } from '@services';
import { call, select, takeLatest } from 'typed-redux-saga';
import { SagaIterator } from 'redux-saga';
import { ProfileActions, ProfileSelectors } from '../profile';

function* connect(): SagaIterator {
  const token = CookieService.get('token');
  yield* call(broadcastingService.connect, token);
}

function* subscribeToMessages(): SagaIterator {
  const profile = yield* select(ProfileSelectors.profile);
  yield* call(broadcastingService.subscribeToMessages, profile.id);
}

export default function* broadcastingSaga(): SagaIterator {
  yield* takeLatest(ProfileActions.refreshSuccess, connect);
  yield* takeLatest(BroadcastingActions.connectionSuccess, subscribeToMessages);
}

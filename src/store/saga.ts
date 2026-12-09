import { all, fork, put } from 'typed-redux-saga';
import authSaga from './auth/saga';
import { SagaIterator } from 'redux-saga';
import { CookieService } from '@services';
import { AuthActions } from '@store/auth';
import { ProfileActions } from '@store/profile';
import profileSaga from './profile/saga';
import messagesPage from '@store/pages/messages/saga';
import broadcastingSaga from '@store/broadcasting/saga';

function* init(): SagaIterator {
  const isAuthenticated = CookieService?.get('isAuthenticated') === 'true';
  yield* put(AuthActions.setIsAuthenticated({ value: isAuthenticated }));

  if (isAuthenticated) {
    yield* put(ProfileActions.refresh());
  }
}

export function* rootSaga(): Generator {
  yield* fork(init);

  yield* all([
    authSaga(),
    profileSaga(),
    messagesPage(),
    broadcastingSaga()
  ]);
}
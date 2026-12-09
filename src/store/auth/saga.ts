import { authService, broadcastingService, CookieService } from '@services';
import { call, put, takeLatest } from 'typed-redux-saga';
import { SagaIterator } from 'redux-saga';
import Router from 'next/router';
import { AuthActions } from './actions';
import { ProfileActions } from '../profile';

function* unauthorize(): SagaIterator {
  CookieService.destroy(['isAuthenticated', 'token']);

  yield* put(ProfileActions.resetState());
  yield* call([authService, authService.logout]);
  yield* call(broadcastingService.destroy);
  yield* call(Router.push, '/');
}

export default function* authSaga(): SagaIterator {
  yield* takeLatest(AuthActions.unauthorize, unauthorize);
}
import { SagaIterator } from 'redux-saga';
import { call, put, takeLatest } from 'typed-redux-saga';
import { CookieService, ProfileService } from '@services';
import { ProfileActions } from './actions';
import { Action } from 'deox';

function* refresh(): SagaIterator {
  try {
    const response = yield* call(ProfileService.get);

    yield* put(ProfileActions.refreshSuccess());
    yield* put(ProfileActions.upsertState({ profile: response }));
  } catch {
    // Profile refresh is best-effort: the header stays empty until the next successful refresh.
  }
}

function* upsertState({ payload }: Action<string, typeof ProfileActions.upsertState.payload>): SagaIterator {
  yield* call(CookieService.set, {
    companyID: payload.profile.companyID?.toString() ?? '',
    companyName: payload.profile.company?.name ?? '',
    companyCurrencyID: payload.profile.company?.currencyID?.toString() ?? ''
  });
}

function* resetState(): SagaIterator {
  yield* call(CookieService.destroy, ['companyID', 'companyName', 'companyCurrencyID']);
}

export default function* profileSaga(): SagaIterator {
  yield* takeLatest(ProfileActions.refresh, refresh);
  yield* takeLatest(ProfileActions.upsertState, upsertState);
  yield* takeLatest(ProfileActions.resetState, resetState);
}

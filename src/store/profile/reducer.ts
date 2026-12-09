import { Action, createReducer } from 'deox';
import { ProfileActions } from './actions';
import { ProfileState } from './state';
import { instanceToPlain } from 'class-transformer';
import { DTOGroup } from '@enums';

const initialState = new ProfileState();

const reducer = createReducer(initialState, (handleAction) => [
  handleAction(ProfileActions.resetState, () => initialState),
  handleAction(ProfileActions.refresh, (state) => ({
    ...state,
    isRefreshing: true
  })),
  handleAction([ProfileActions.refreshSuccess, ProfileActions.refreshFailure], (state) => ({
    ...state,
    isRefreshing: false
  })),
  handleAction(ProfileActions.upsertState, (state, { payload }) => ({
    ...state,
    profile: {
      ...state.profile,
      ...instanceToPlain(payload.profile, { groups: [DTOGroup.MAIN] })
    }
  }))
]);

export function profileReducer(state: ProfileState | undefined, action: Action<any>): ProfileState {
  return reducer(state, action);
}

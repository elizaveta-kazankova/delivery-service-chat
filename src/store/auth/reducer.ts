import { Action, createReducer } from 'deox';
import { AuthActions } from './actions';
import { AuthState } from './state';

const initialState = new AuthState();

const reducer = createReducer(initialState, (handleAction) => [
  handleAction(AuthActions.unauthorize, () => initialState),
  handleAction(AuthActions.setIsAuthenticated, (state, { payload }) => ({
    ...state,
    isAuthenticated: payload.value
  }))
]);

export function authReducer(state: AuthState | undefined, action: Action<any>): AuthState {
  return reducer(state, action);
}
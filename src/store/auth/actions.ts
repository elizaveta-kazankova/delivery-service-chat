import { action, actionWithPayload } from '../action-factory';

export class AuthActions {
  public static unauthorize = action(
    '[Auth] Unauthorize'
  );

  public static setIsAuthenticated = actionWithPayload<{ value: boolean }>(
    '[Auth] Set is authenticated'
  );
}
import { User } from '@models';
import { action, actionWithPayload } from '../action-factory';

export class ProfileActions {
  public static resetState = action(
    '[Profile] Reset state'
  );

  public static refresh = action(
    '[Profile] Refresh'
  );

  public static refreshSuccess = action(
    '[Profile] Refresh success'
  );

  public static refreshFailure = action(
    '[Profile] Refresh failure'
  );

  public static upsertState = actionWithPayload<{ profile: Partial<User> }>(
    '[Profile] Upsert state'
  );
}

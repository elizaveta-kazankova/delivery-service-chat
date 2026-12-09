import { action, actionWithPayload } from '../action-factory';
import { Message } from '@models';

export class BroadcastingActions {
  public static connectionSuccess = action(
    '[Broadcasting] Connection success'
  );

  public static connectionFailure = actionWithPayload<{ error: any }>(
    '[Broadcasting] Connection failure'
  );

  public static messageReceived = actionWithPayload<{ message: Message }>(
    '[Broadcasting] Message received'
  );
}

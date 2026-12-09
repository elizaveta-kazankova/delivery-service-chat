import { configuration } from '@configurations';
import Pusher from 'pusher-js';
import { BroadcastingActions } from '@store/broadcasting';
import { DTOGroup, MessageEvent, PusherEvent } from '@enums';
import { plainToInstance } from 'class-transformer';
import { Message } from '@models';
import { store } from '@store/store';
import { ToastService } from './toast';

export class BroadcastingService {
  private client: Pusher | null;

  public connect = (token: string): void => {
    this.client = new Pusher(process.env.NEXT_PUBLIC_PUSHER_APP_KEY as string, {
      authEndpoint: process.env.NEXT_PUBLIC_PUSHER_AUTH_URL,
      cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER,
      forceTLS: false,
      auth: {
        headers: {
          Authorization: `Bearer ${token}`
        }
      },
      activityTimeout: configuration.pusher.activityTimeout
    });

    this.client.connection.bind(PusherEvent.CONNECTED, this.onConnectionSuccess);
    this.client.connection.bind(PusherEvent.FAILED, this.onConnectionFailure);
  };

  public subscribeToMessages = (userID: number): void => {
    const channelName = `private-users.${userID}`;

    const newChannel = this.client?.subscribe(channelName);

    newChannel?.bind(MessageEvent.CREATED, this.onNewMessage);
    newChannel?.bind(PusherEvent.SUBSCRIPTION_ERROR, this.onConnectionFailure);
  };

  public destroy = (): void => {
    if (this.client) {
      this.client.disconnect();
      this.client = null;
    }
  };

  private onConnectionSuccess = (): void => {
    store.dispatch(BroadcastingActions.connectionSuccess());
  };

  private onConnectionFailure = (error?: any): void => {
    store.dispatch(BroadcastingActions.connectionFailure({ error }));
  };

  private onNewMessage = (data: any): void => {
    const message = plainToInstance(Message, data.message as object, { groups: [DTOGroup.MAIN] });
    store.dispatch(BroadcastingActions.messageReceived({ message }));
    ToastService.show(`${message.sender.fullName}: ${message.text}`, 'info');
  };
}

export const broadcastingService = new BroadcastingService();

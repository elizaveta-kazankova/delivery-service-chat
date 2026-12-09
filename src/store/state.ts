import { AuthState } from './auth';
import { ProfileState } from './profile';
import { MessagesPageState } from './pages/messages';

export class AppState {
  public auth: AuthState;
  public profile: ProfileState;
  public pages: {
    messages: MessagesPageState;
  };
}
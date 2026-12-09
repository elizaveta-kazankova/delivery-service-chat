import { apiClient } from './api';
import { configuration } from '@configurations';
import { CookieService } from './cookie';

export class AuthService {
  public logoutPromise: Promise<void> | null;
  private tokenRefreshPromise: Promise<unknown> | null;

  constructor() {
    this.tokenRefreshPromise = null;
    this.logoutPromise = null;
  }

  public refreshToken(): Promise<unknown> | null {
    if (!this.tokenRefreshPromise) {
      this.tokenRefreshPromise = apiClient
        .get<{ token: string }>('/auth/refresh')
        .then(({ token }) => {
          CookieService.set({ token });
        })
        .finally(() => {
          this.tokenRefreshPromise = null;
        });
    }

    return this.tokenRefreshPromise;
  }

  public logout(): Promise<unknown> | null {
    if (!this.logoutPromise) {
      this.logoutPromise = apiClient.post<void>(configuration.auth.logoutRoute)
        .finally(() => {
          this.logoutPromise = null;
        });
    }

    return this.logoutPromise;
  }
}

export const authService = new AuthService();
import { AxiosRequestConfig } from 'axios';
import { authService } from '../services';
import { configuration } from '@configurations';

export async function logoutInterceptor(config: AxiosRequestConfig): Promise<AxiosRequestConfig> {
  if (config.url !== configuration.auth.logoutRoute && authService.logoutPromise) {
    await authService.logoutPromise;
  }

  return config;
}

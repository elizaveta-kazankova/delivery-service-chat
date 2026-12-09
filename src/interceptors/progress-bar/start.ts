import { AxiosRequestConfig } from 'axios';
import NProgress from 'nprogress';

export function progressBarStartInterceptor(config: AxiosRequestConfig): AxiosRequestConfig {
  if (process.browser) {
    NProgress.start();
  }

  return config;
}

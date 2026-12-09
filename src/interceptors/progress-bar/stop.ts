import NProgress from 'nprogress';
import { AxiosResponse } from 'axios';

export function progressBarStopInterceptor<T = AxiosResponse | any>(result: T): T {
  if (process.browser) {
    NProgress.done();
  }

  return result;
}

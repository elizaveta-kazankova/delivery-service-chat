import { AxiosError, AxiosResponse } from 'axios';

export function isAxiosResponse(value?: AxiosError | unknown): value is AxiosResponse {
  if (value) {
    const v = value as Record<string, unknown>;
    return !!v['data'] && !!v['config'] && !!v['headers'] && !!v['request'];
  }

  return false;
}

import { AxiosResponse } from 'axios';
import { isAxiosResponse } from './types';

export function getErrorPayload(value?: AxiosResponse | unknown): AxiosResponse | null {
  return isAxiosResponse(value) ? value : null;
}

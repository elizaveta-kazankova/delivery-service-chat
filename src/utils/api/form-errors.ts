import { AxiosResponse } from 'axios';

export function getErrorText(response: AxiosResponse | null): string {
  const errors = response?.data?.errors;

  if (errors && Object.keys(errors).length) {
    return errors[Object.keys(errors)[0]][0];
  } else if (response?.data?.error) {
    return response.data.error;
  } else {
    return response?.data?.message;
  }
}

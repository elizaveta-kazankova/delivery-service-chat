import { configuration } from '@configurations';

export function formatNumber(number: number, options?: Intl.NumberFormatOptions, locale?: string): string {
  return Intl.NumberFormat(locale || configuration.language.default, options)
    .format(number);
}

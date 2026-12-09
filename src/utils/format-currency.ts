import { formatNumber } from './format-number';
import { Currency } from '@enums';
import { CookieService } from '@services';

export function formatCurrency(number: number, currencyID?: number): string {
  // TODO: remove default currency
  const currency = Currency[parseInt(CookieService.get('companyCurrencyID'), 10)] ?? Currency[Currency.EUR];

  return formatNumber(number, {
    style: 'currency',
    currency: currencyID ? Currency[currencyID] : currency,
    maximumFractionDigits: 2
  });
}

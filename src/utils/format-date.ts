import { DateTime } from 'luxon';
import { DateTimeFormat, configuration } from '@configurations';

export function formatDate(date: DateTime, format: DateTimeFormat): string {
  return date.toFormat(configuration.dateTimeFormat[format]);
}

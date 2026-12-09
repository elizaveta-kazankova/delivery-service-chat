import { Transform } from 'class-transformer';
import { DateTime } from 'luxon';

export function TransformDate(withTime: boolean = true): Function {
  const toPlain = Transform(
    ({ value }) => {
      if (DateTime.isDateTime(value)) {
        const utcValue = value.toUTC();
        return withTime ? utcValue.toISO() : utcValue.toISODate();
      }
      return value;
    },
    { toPlainOnly: true }
  );

  const toClass = Transform(({ value }) => DateTime.fromISO(value)
    .toLocal(), {
    toClassOnly: true
  });

  return (target: any, key: string): void => {
    toPlain(target, key);
    toClass(target, key);
  };
}

import { Transform } from 'class-transformer';

export function TransformEmptyString(): Function {
  const toPlain = Transform(({ value }): string | null => (value?.trim?.() ? value : null), { toPlainOnly: true });

  return (target: any, key: string): void => {
    toPlain(target, key);
  };
}

export function parseNumberIfValid(value: string | undefined): number | null {
  if (value) {
    const valueAsNumber = parseInt(value, 10);

    return isNaN(valueAsNumber) ? null : valueAsNumber;
  }

  return null;
}

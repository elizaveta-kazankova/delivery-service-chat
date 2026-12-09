import { parseNumberIfValid } from './parse-number-if-valid';

export function parseEntityPageParams(options: { params: any; shouldHasAbilityToCreate?: boolean }): {
  id?: number | null;
  isInvalid?: boolean;
} {
  const { params, shouldHasAbilityToCreate = true } = options;
  const queryParamID = parseNumberIfValid(params?.id);

  if (queryParamID ?? (shouldHasAbilityToCreate && params?.id === 'new')) {
    return { id: queryParamID };
  } else {
    return { isInvalid: true };
  }
}

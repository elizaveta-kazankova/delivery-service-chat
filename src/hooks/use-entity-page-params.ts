import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { parseEntityPageParams } from '@utils';

export function useEntityPageParams(options: {
  shouldHasAbilityToCreate?: boolean;
  onInit?: (id: number) => void;
  onDestroy?: () => void;
}): void {
  const { shouldHasAbilityToCreate, onInit, onDestroy } = options;
  const router = useRouter();

  useEffect(() => {
    const { isInvalid, id } = parseEntityPageParams({ shouldHasAbilityToCreate, params: router.query });
    if (isInvalid) {
      router.push('/404');
    }

    if (id) {
      onInit?.(id);
    }

    return () => onDestroy?.();
  }, []);
}

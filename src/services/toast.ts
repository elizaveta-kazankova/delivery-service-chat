import { ReactNode } from 'react';
import { toast, TypeOptions } from 'react-toastify';
import Icon, { IconVariant } from '@components/ui-kit/icon/icon';

export class ToastService {
  public static show(node: ReactNode, type: TypeOptions): void {
    let variant: IconVariant;

    switch (type) {
      case 'info':
        variant = 'info';
        break;
      case 'success':
        variant = 'check';
        break;
      case 'error':
        variant = 'close';
        break;
    }

    toast(node, {
      type,
      icon: () => Icon({ variant, mask: 'white' })
    });
  }
}

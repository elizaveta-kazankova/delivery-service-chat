import classNames from 'classnames/bind';
import styles from './icon.module.scss';

const classesContext = classNames.bind(styles);

export type IconVariant =
  | 'back'
  | 'down'
  | 'home'
  | 'package'
  | 'scroll'
  | 'comment'
  | 'profile'
  | 'configure'
  | 'logout'
  | 'search'
  | 'camera'
  | 'loading'
  | 'emoji-smile'
  | 'yacht'
  | 'card'
  | 'info'
  | 'check'
  | 'close'
  | 'send'
  | 'edit'
  | 'delete'
  | 'pay'
  | 'pay-visa'
  | 'location';
type IconSpecificSize = 'small' | 'tiny';
type IconMask = 'placeholder' | 'label' | 'primary' | 'body' | 'white';

export default function Icon(props: {
  variant: IconVariant | Array<IconVariant>;
  mask?: IconMask;
  specificSize?: IconSpecificSize;
  className?: string;
}): JSX.Element {
  const { variant, mask, specificSize, className } = props;
  const isPayVariant = variant.includes('pay');

  return (
    <span
      className={classNames(
        'icon',
        classesContext('icon', className, {
          'icon-mask': !isPayVariant,
          [`icon-${isPayVariant ? variant[1] : variant}`]: variant,
          [`icon-mask-${mask}`]: mask,
          [`icon-${specificSize}`]: specificSize,
          'icon-pay': isPayVariant
        })
      )}
    />
  );
}

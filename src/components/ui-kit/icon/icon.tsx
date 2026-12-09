import classNames from 'classnames/bind';
import styles from './icon.module.scss';

const classesContext = classNames.bind(styles);

export type IconVariant = 'back' | 'comment' | 'logout' | 'send' | 'info' | 'check' | 'close';
type IconMask = 'label' | 'primary' | 'white';

export default function Icon(props: {
  variant: IconVariant;
  mask?: IconMask;
  className?: string;
}): JSX.Element {
  const { variant, mask, className } = props;

  return (
    <span
      className={classNames(
        'icon',
        classesContext('icon', className, {
          'icon-mask': true,
          [`icon-${variant}`]: true,
          [`icon-mask-${mask}`]: mask
        })
      )}
    />
  );
}
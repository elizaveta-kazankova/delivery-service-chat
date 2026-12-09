import classNames from 'classnames/bind';
import styles from './box.module.scss';
import { HTMLProps } from '@types';

const classesContext = classNames.bind(styles);

export default function Box({
  isInner,
  className,
  ...restProps
}: {
  isInner?: boolean;
} & HTMLProps<HTMLDivElement>): JSX.Element {
  return <div
    {...restProps}
    className={classesContext('box', { 'box-inner': isInner }, className)} />;
}

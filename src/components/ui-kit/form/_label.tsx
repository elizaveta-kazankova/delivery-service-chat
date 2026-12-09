import styles from './form.module.scss';
import classNames from 'classnames/bind';
import { HTMLProps } from '@types';

const classesContext = classNames.bind(styles);

export default function FormLabel({
  text,
  className,
  ...restProps
}: HTMLProps<HTMLDivElement> & {
  text: string;
}): JSX.Element {
  return (
    <div
      {...restProps}
      className={classesContext('form-label', className)}>
      {text}
    </div>
  );
}

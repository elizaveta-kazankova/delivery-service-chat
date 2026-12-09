import styles from './form.module.scss';
import classNames from 'classnames/bind';
import { HTMLProps } from '@types';
import FormLabel from './_label';
import FormError from './_error';

const classesContext = classNames.bind(styles);

export default function FormGroup({
  label,
  children,
  error,
  className,
  ...restProps
}: HTMLProps<HTMLDivElement> & {
  label?: string;
  error?: string;
}): JSX.Element {
  return (
    <div
      {...restProps}
      className={classesContext('form-group', className)}>
      {label && <FormLabel text={label} />}
      {children}
      {error && <FormError error={error} />}
    </div>
  );
}

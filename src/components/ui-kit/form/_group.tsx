import styles from './form.module.scss';
import classNames from 'classnames/bind';
import { HTMLProps } from '@types';

const classesContext = classNames.bind(styles);

export default function FormGroup({ children, className, ...restProps }: HTMLProps<HTMLDivElement>): JSX.Element {
  return (
    <div
      {...restProps}
      className={classesContext('form-group', className)}>
      {children}
    </div>
  );
}
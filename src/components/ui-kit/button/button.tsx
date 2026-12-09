import classNames from 'classnames/bind';
import { ButtonHTMLAttributes, forwardRef, Ref } from 'react';
import styles from './button.module.scss';

const classesContext = classNames.bind(styles);

function Button(
  { className, ...restProps }: ButtonHTMLAttributes<HTMLButtonElement>,
  ref: Ref<HTMLButtonElement>
): JSX.Element {
  return (
    <button
      ref={ref}
      {...restProps}
      className={classesContext('button', 'button-primary', className)}
    />
  );
}

export default forwardRef(Button);
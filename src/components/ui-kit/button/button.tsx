import classNames from 'classnames/bind';
import { ButtonHTMLAttributes, forwardRef, Ref } from 'react';
import styles from './button.module.scss';

const classesContext = classNames.bind(styles);

type ButtonVariant = 'primary';
type ButtonSize = 'middle' | 'small';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  isBlock?: boolean;
  size?: ButtonSize;
  isDisabled?: boolean;
}

function Button(
  { variant, isBlock, size, isDisabled, className, ...restProps }: ButtonProps,
  ref: Ref<HTMLButtonElement>
): JSX.Element {
  return (
    <button
      ref={ref}
      disabled={isDisabled}
      {...restProps}
      className={classesContext(
        'button',
        `button-${variant ?? 'primary'}`,
        {
          'button-block': isBlock,
          [`button-${size}`]: size
        },
        className
      )}
    />
  );
}

export default forwardRef(Button);

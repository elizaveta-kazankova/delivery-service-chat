import styles from './button.module.scss';
import classNames from 'classnames/bind';
import { AnchorHTMLAttributes, forwardRef, Ref } from 'react';
import Link from 'next/link';

export type ButtonLinkVariant = 'primary' | 'label' | 'placeholder' | 'custom';

const classesContext = classNames.bind(styles);

function ButtonLink(
  {
    href,
    children,
    onClick,
    variant,
    className
  }: AnchorHTMLAttributes<HTMLAnchorElement> & {
    onClick?: () => void;
    variant?: ButtonLinkVariant;
  },
  ref: Ref<HTMLAnchorElement>
): JSX.Element {
  function keyPressed(code: string): void {
    if (code === 'Enter') {
      onClick?.();
    }
  }

  const linkElement = (
    <a
      ref={ref}
      onClick={() => onClick?.()}
      onKeyPress={(event) => keyPressed(event.code)}
      tabIndex={0}
      role='button'
      className={classesContext(className, {
        'button-link': variant !== 'custom',
        [`button-link-${variant}`]: variant
      })}
    >
      {children}
    </a>
  );

  return <>{href ? <Link href={href}>{linkElement}</Link> : linkElement}</>;
}

export default forwardRef(ButtonLink);

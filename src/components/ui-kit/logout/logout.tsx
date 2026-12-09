import { ReactNode } from 'react';
import { AuthActions } from '@store/auth';
import { useDispatch } from 'react-redux';
import classNames from 'classnames/bind';
import styles from './logout.module.scss';
import ButtonLink, { ButtonLinkVariant } from '@components/ui-kit/button/link';

const classesContext = classNames.bind(styles);

export default function Logout({
  children,
  buttonVariant,
  className
}: {
  children: ReactNode;
  buttonVariant?: ButtonLinkVariant;
  className?: string;
}): JSX.Element {
  const dispatch = useDispatch();

  return (
    <ButtonLink
      onClick={() => dispatch(AuthActions.unauthorize())}
      variant={buttonVariant}
      className={classesContext(className, 'logout')}
    >
      {children}
    </ButtonLink>
  );
}
import { ReactNode } from 'react';
import { AuthActions } from '@store/auth';
import { useDispatch } from 'react-redux';
import ButtonLink, { ButtonLinkVariant } from '@components/ui-kit/button/link';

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
      className={className}
    >
      {children}
    </ButtonLink>
  );
}
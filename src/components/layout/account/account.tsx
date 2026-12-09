import classNames from 'classnames/bind';
import styles from './account.module.scss';
import Link from 'next/link';
import Icon, { IconVariant } from '../../ui-kit/icon/icon';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import { useDispatch, useSelector } from 'react-redux';
import Logout from '@components/ui-kit/logout/logout';
import { ProfileActions, ProfileSelectors } from '@store/profile';
import { useEffect } from 'react';
import { AuthActions, AuthSelectors } from '@store/auth';
import Image from 'next/image';
import { mockProfile } from '../../../mocks/chat';

/* TEMPORARY: mock auth switch for screenshotting account pages without logging in. Safe to remove. */
const USE_MOCK_AUTH = true;

const classesContext = classNames.bind(styles);

type MenuItem = { path: string; icon: IconVariant; title: string };

export default function AccountLayout(props: { children: JSX.Element }): JSX.Element {
  const { children } = props;
  const { t } = useTranslation('components:layout:account');

  const isAuthenticated = useSelector(AuthSelectors.isAuthenticated);
  const profile = useSelector(ProfileSelectors.profile);
  const router = useRouter();
  const dispatch = useDispatch();

  function isActiveRoute(path: string): boolean {
    return path === '/' ? router.pathname === path : router.pathname.includes(path);
  }

  const menuItems: Array<MenuItem> = [{ path: '/chat', icon: 'comment', title: t('TEXT_CHAT') }];

  const pageTitle = menuItems.find((item) => isActiveRoute(item.path))?.title;

  useEffect(() => {
    if (USE_MOCK_AUTH) {
      dispatch(AuthActions.setIsAuthenticated({ value: true }));
      dispatch(ProfileActions.upsertState({ profile: mockProfile }));

      return;
    }

    if (!isAuthenticated) {
      router.push('/log-in');
    }
  }, [isAuthenticated]);

  return (
    <div
      id='mainScrollableDiv'
      className={classesContext('app', 'account')}>
      <aside className={styles['account-leftsidebar']}>
        <Link href='/'>
          <a className={classesContext('logo', 'logo-small', 'account-logo')}>.</a>
        </Link>
        <div className={styles['account-menu']}>
          {menuItems.map((item, index) => (
            <Link
              href={item.path}
              key={index}>
              <a
                className={classesContext('account-item', {
                  'account-item-active': isActiveRoute(item.path)
                })}
              >
                <Icon
                  variant={item.icon}
                  mask={isActiveRoute(item.path) ? 'primary' : 'label'}
                  className={styles['account-item-icon']}
                />
                <span className={styles['account-item-title']}>{item.title}</span>
              </a>
            </Link>
          ))}
          <Logout
            buttonVariant='custom'
            className={classesContext('account-item', 'account-item-logout')}>
            <Icon
              variant='logout'
              mask='label'
              className={styles['account-item-icon']} />
            <span className={styles['account-item-title']}>{t('TEXT_LOGOUT')}</span>
          </Logout>
        </div>
      </aside>
      <div className={styles['account-container']}>
        <header className={styles['account-header']}>
          <h1>{pageTitle}</h1>
          {profile && (
            <div className={styles['account-company']}>
              {profile.company?.name}
              <div className={`thumbnail ${styles['account-company-thumb']}`}>
                {profile.company.photo && (
                  <Image
                    src={profile.company.photo.link}
                    layout='fill'
                    objectFit='cover'
                    alt={profile.company.photo.name}
                  />
                )}
              </div>
            </div>
          )}
        </header>
        <div className={classesContext('account-content')}>{children}</div>
      </div>
    </div>
  );
}

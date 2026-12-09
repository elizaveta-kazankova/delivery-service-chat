import styles from './item-container.module.scss';
import classNames from 'classnames/bind';
import { formatDate } from '@utils';
import { Message } from '@models';
import { useTranslation } from 'next-i18next';
import { findKey } from 'lodash';
import { UserRole } from '@enums';

export default function MessagesItemContainer(props: {
  children: JSX.Element;
  message: Message;
  messageClassName?: string;
  isOwn?: boolean;
  hasSenderRole?: boolean;
  hasDate?: boolean;
}): JSX.Element {
  const { children, message, messageClassName, isOwn, hasSenderRole, hasDate } = props;
  const classesContext = classNames.bind(styles);

  const { t } = useTranslation('components:pages:messages:item-container');
  const roleKey = findKey(UserRole, (value) => value === message.sender.roleID);

  return (
    <div>
      {hasDate && <div className={styles['container-date']}>{formatDate(message.createdAt, 'dateLong')}</div>}
      {hasSenderRole && (
        <div className={styles['container-sender']}>
          {t('TEXT_BY')} {t(`TEXT_${roleKey}`)}
        </div>
      )}
      <div className={classesContext('container-content', { 'container-content-own': isOwn })}>
        <div className={classesContext(styles['container-message'], messageClassName)}>{children}</div>
        <div className={styles['container-time']}>{formatDate(message.createdAt, 'timeShort')}</div>
      </div>
    </div>
  );
}

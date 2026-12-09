import MessagesItemContainer from '@components/pages/messages/item-container/item-container';
import styles from './order-item.module.scss';
import ButtonLink from '@components/ui-kit/button/link';
import { useTranslation } from 'next-i18next';
import { formatCurrency, formatDate } from '@utils';
import { CartItem, Message } from '@models';

export default function MessagesOrderItem(props: {
  message: Message;
  isOwn?: boolean;
  hasDate?: boolean;
}): JSX.Element {
  const { t } = useTranslation('components:pages:messages:order-item');
  const { message, isOwn, hasDate } = props;
  const { order } = message;

  return (
    <MessagesItemContainer
      message={message}
      messageClassName={styles.item}
      isOwn={isOwn}
      hasDate={hasDate}>
      <>
        <div className={styles['item-header']}>
          <div className={styles['item-title']}>#{order.id}</div>
          <ButtonLink
            href={`/orders/${order.id}`}
            variant='primary'>
            {t('LINK_SEE_DETAILS')}
          </ButtonLink>
        </div>
        <div className={styles['item-section']}>
          <div className={styles['item-subtitle']}>{order.customer.fullName}</div>
          <div className={styles['item-data']}>{order.customer.phone}</div>
        </div>
        <div className={styles['item-section']}>
          <div className={styles['item-subtitle']}>{t('TEXT_SCHEDULE')}</div>
          <div className={styles['item-data']}>
            {formatDate(order.shippingDate, 'dateShort')} {t('TEXT_AT')} {formatDate(order.shippingDate, 'timeLong')}
          </div>
        </div>
        <div className={styles['item-section']}>
          <div className={styles['item-subtitle']}>{t('TEXT_LOCATION')}</div>
          <div className={styles['item-data']}>{order.locationName}</div>
        </div>
        <div className={styles['item-section']}>
          <div className={styles['item-subtitle']}>{t('TEXT_PRODUCTS')}</div>
          {order.cart.map((item: CartItem) => (
            <div
              key={item.product.id}
              className={styles['item-data']}>
              {item.product.name}
            </div>
          ))}
        </div>
        <div className={styles['item-footer']}>
          <div>{t('TEXT_TOTAL')}</div>
          <div className={styles['item-title']}>{formatCurrency(order.summary, order.currencyID)}</div>
        </div>
      </>
    </MessagesItemContainer>
  );
}

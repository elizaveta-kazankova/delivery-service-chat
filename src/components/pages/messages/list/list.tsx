import List from '@components/common/list/list';
import styles from './list.module.scss';
import MessagesItem from '@components/pages/messages/item/item';
import MessagesOrderItem from '@components/pages/messages/order-item/order-item';
import { useDispatch, useSelector } from 'react-redux';
import { MessagesPageActions, MessagesPageSelectors } from '@store/pages/messages';
import { Message } from '@models';
import { MessageType, UserRole } from '@enums';
import { ProfileSelectors } from '@store/profile';

export default function MessagesList(): JSX.Element {
  const isLoading = useSelector(MessagesPageSelectors.isLoading);
  const items = useSelector(MessagesPageSelectors.items);
  const totalItems = useSelector(MessagesPageSelectors.totalItems);
  const profile = useSelector(ProfileSelectors.profile);

  const dispatch = useDispatch();

  function scrolled(): void {
    if (!isLoading) {
      dispatch(MessagesPageActions.loadNextPage());
    }
  }

  function renderItem(message: Message, index: number): JSX.Element {
    const isOwn = message.sender.companyID === profile?.companyID;

    const nextMessage = items[index + 1];
    const hasSenderRole =
      message.sender.roleID !== UserRole.USER && (!nextMessage || nextMessage.sender.roleID !== message.sender.roleID);
    const hasDate = !nextMessage || !nextMessage.createdAt.startOf('day')
      .equals(message.createdAt.startOf('day'));

    switch (message.type) {
      case MessageType.USUAL:
        return (
          <MessagesItem
            key={message.id}
            message={message}
            isOwn={isOwn}
            hasSenderRole={hasSenderRole}
            hasDate={hasDate}
          />
        );
      case MessageType.ORDER:
        return <MessagesOrderItem
          key={message.id}
          message={message}
          isOwn={isOwn}
          hasDate={hasDate} />;
    }
  }

  return (
    <List
      length={items.length}
      totalItems={totalItems}
      scrolled={scrolled}
      className={styles.list}>
      {items.map((item, index) => renderItem(item, index))}
    </List>
  );
}

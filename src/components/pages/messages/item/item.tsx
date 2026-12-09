import MessagesItemContainer from '@components/pages/messages/item-container/item-container';
import styles from './item.module.scss';
import { Message } from '@models';

export default function MessagesItem(props: {
  message: Message;
  isOwn?: boolean;
  hasSenderRole?: boolean;
  hasDate?: boolean;
}): JSX.Element {
  const { message, isOwn, hasSenderRole, hasDate } = props;

  return (
    <MessagesItemContainer
      message={message}
      messageClassName={styles.item}
      isOwn={isOwn}
      hasSenderRole={hasSenderRole}
      hasDate={hasDate}
    >
      <div>{message.text}</div>
    </MessagesItemContainer>
  );
}

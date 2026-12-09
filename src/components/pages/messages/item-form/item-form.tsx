import styles from './item-form.module.scss';
import { useState } from 'react';
import FormText from '@components/ui-kit/form/_text';
import Button from '@components/ui-kit/button/button';
import Icon from '@components/ui-kit/icon/icon';
import { useDispatch, useSelector } from 'react-redux';
import { MessagesPageActions, MessagesPageSelectors } from '@store/pages/messages';

export default function MessagesItemForm(): JSX.Element {
  const [text, setText] = useState('');
  const isSubmitting = useSelector(MessagesPageSelectors.isSubmitting);
  const dispatch = useDispatch();

  function sendButtonPressed(): void {
    dispatch(MessagesPageActions.createMessage({ text }));
    setText('');
  }

  return (
    <div className={styles['item-form']}>
      <FormText
        value={text}
        onChange={(event) => setText(event.target.value)}
        className={styles['item-form-message']}
        inputClassName={styles['item-form-input']}
      />
      <Button
        onClick={sendButtonPressed}
        className={styles['item-form-send']}
        disabled={!text || isSubmitting}>
        <Icon
          variant='send'
          mask='white' />
      </Button>
    </div>
  );
}

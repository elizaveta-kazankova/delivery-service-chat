import classNames from 'classnames/bind';
import styles from './subtitle-back.module.scss';
import Icon from '../../ui-kit/icon/icon';

const classesContext = classNames.bind(styles);

export default function SubtitleBack(props: { onClick: () => void; text: string; className?: string }): JSX.Element {
  const { onClick, text, className } = props;

  function keyPressed(code: string): void {
    if (code === 'Enter') {
      onClick();
    }
  }

  return (
    <h2 className={classesContext('subtitleback', className)}>
      <a
        onClick={onClick}
        onKeyPress={(event) => keyPressed(event.code)}
        tabIndex={0}
        role='button'>
        <Icon
          variant='back'
          className={styles['subtitleback-icon']} />
      </a>
      {text}
    </h2>
  );
}

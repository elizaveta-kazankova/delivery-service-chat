import styles from './form.module.scss';

export default function FormError({ error }: { error: string }): JSX.Element {
  return <div className={styles['form-error']}>{error}</div>;
}

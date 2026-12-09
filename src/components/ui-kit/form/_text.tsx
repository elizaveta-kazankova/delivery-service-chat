import { DetailedHTMLProps, InputHTMLAttributes } from 'react';
import classNames from 'classnames/bind';
import styles from './form.module.scss';
import FormGroup from './_group';

const classesContext = classNames.bind(styles);

export type FormTextProps = DetailedHTMLProps<
  InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
> & {
  inputClassName?: string;
};

export default function FormText({ className, inputClassName, ...inputProps }: FormTextProps): JSX.Element {
  return (
    <FormGroup className={classesContext(className)}>
      <input
        {...inputProps}
        className={classesContext('form-control', inputClassName)}
      />
    </FormGroup>
  );
}
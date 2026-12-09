import { DetailedHTMLProps, InputHTMLAttributes } from 'react';
import { FormikProps, FormikValues } from 'formik';
import { get } from 'lodash';
import classNames from 'classnames/bind';
import styles from './form.module.scss';
import FormGroup from './_group';

const classesContext = classNames.bind(styles);

export type FormTextProps<T = FormikValues> = DetailedHTMLProps<
  InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
> & {
  formik?: FormikProps<T>;
  label?: string;
  inputClassName?: string;
};

export type InputValue = string | number | undefined | ReadonlyArray<string>;

export function getValue<T>(formik: FormikProps<T> | undefined, name: string | undefined): InputValue {
  if (formik && name) {
    return get(formik.values, name);
  }
}

export function getTouched<T>(formik: FormikProps<T> | undefined, name: string | undefined): Array<string> | undefined {
  if (formik && name) {
    return get(formik.touched, name);
  }
}

export function getError<T>(formik: FormikProps<T> | undefined, name: string | undefined): string | undefined {
  if (formik && name && getTouched(formik, name)) {
    return get(formik.errors, name);
  }
}

export function onBlur<T>(formik: FormikProps<T> | undefined, name: string | undefined): void {
  if (formik && name && getTouched(formik, name)) {
    formik.getFieldHelpers(name)
      ?.setTouched(true);
  }
}

export default function FormText<T>({
  type,
  formik,
  name,
  placeholder,
  disabled,
  label,
  step,
  className,
  inputClassName,
  ...inputProps
}: FormTextProps<T>): JSX.Element {
  const error = getError<T>(formik, name);

  return (
    <FormGroup
      label={label}
      error={error}
      className={classesContext(className)}>
      <input
        onChange={formik?.handleChange}
        onBlur={() => onBlur<T>(formik, name)}
        name={name}
        value={getValue<T>(formik, name) ?? ''}
        disabled={disabled}
        placeholder={placeholder ?? ''}
        type={type ?? 'text'}
        step={type === 'number' ? step ?? 0.01 : undefined}
        className={classesContext('form-control', { 'form-control-error': error }, inputClassName)}
        {...inputProps}
      />
    </FormGroup>
  );
}

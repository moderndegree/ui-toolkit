import { Field, FieldLabel } from '@ui-sdk/react/field';
import { Input as SdkInput } from '@ui-sdk/react/input';
import { useId } from 'react';
import type { ChangeEvent, InputHTMLAttributes } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function Input({
  label,
  error,
  id,
  className = '',
  onChange,
  ...rest
}: InputProps) {
  const errorId = useId();
  return (
    <Field className={`field${className ? ` ${className}` : ''}`}>
      <FieldLabel>{label}</FieldLabel>
      <SdkInput
        className="input"
        id={id}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? errorId : undefined}
        onValueChange={(value) => {
          onChange?.({
            target: { value },
          } as unknown as ChangeEvent<HTMLInputElement>);
        }}
        {...(rest as Record<string, unknown>)}
      />
      {error ? (
        <p id={errorId} className="field__error">
          {error}
        </p>
      ) : null}
    </Field>
  );
}

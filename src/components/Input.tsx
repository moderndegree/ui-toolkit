import { Field, FieldLabel } from '@ui-sdk/react/field';
import { Input as SdkInput } from '@ui-sdk/react/input';
import { useId } from 'react';
import type { InputHTMLAttributes } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

/**
 * The SDK renders a real <input> and forwards the props it doesn't consume —
 * including `onChange`, `value` and `defaultValue` — straight to it, so
 * consumers receive genuine DOM events and get standard controlled /
 * uncontrolled semantics. Nothing is synthesized here.
 */
export function Input({
  label,
  error,
  id,
  className = '',
  value,
  defaultValue,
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
        {...rest}
        // Native <input> types value/defaultValue as string | number |
        // readonly string[]; this field renders text only, and the SDK
        // accepts string — narrow once, at the boundary.
        value={value as string | undefined}
        defaultValue={defaultValue as string | undefined}
      />
      {error ? (
        <p id={errorId} className="field__error">
          {error}
        </p>
      ) : null}
    </Field>
  );
}
import {
  Checkbox as SdkCheckbox,
  CheckboxIndicator,
} from '@ui-sdk/react/checkbox';
import type { ChangeEvent, InputHTMLAttributes } from 'react';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
}

export function Checkbox({
  label,
  className = '',
  onChange,
  ...rest
}: CheckboxProps) {
  return (
    <label
      className={`field field--check${className ? ` ${className}` : ''}`}
    >
      <SdkCheckbox
        className="input-checkbox"
        onCheckedChange={(next) => {
          onChange?.({
            target: { checked: next === true },
          } as unknown as ChangeEvent<HTMLInputElement>);
        }}
        {...(rest as Record<string, unknown>)}
      >
        <CheckboxIndicator aria-hidden="true">✓</CheckboxIndicator>
      </SdkCheckbox>
      <span>{label}</span>
    </label>
  );
}

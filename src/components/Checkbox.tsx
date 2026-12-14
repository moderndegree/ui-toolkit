import {
  Checkbox as SdkCheckbox,
  CheckboxIndicator,
} from '@ui-sdk/react/checkbox';
import type { ChangeEvent, ComponentProps, InputHTMLAttributes } from 'react';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
}

/**
 * The SDK reports check state as `CheckedState` (boolean | "indeterminate")
 * instead of raising a DOM event, so this component bridges that to the
 * native ChangeEvent shape consumers expect. The bridge carries the
 * control's own `name`/`value` so `e.target` looks like the hidden form
 * input's. Everything else (`checked`, `defaultChecked`, `name`, `value`,
 * `disabled`, `required`, …) is passed through to the SDK, which controls
 * the hidden native input that participates in form submission.
 */
export function Checkbox({
  label,
  className = '',
  onChange,
  value,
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
            target: {
              type: 'checkbox',
              name: rest.name,
              value: value ?? 'on',
              checked: next === true,
            },
          } as unknown as ChangeEvent<HTMLInputElement>);
        }}
        // The SDK's control part types its handlers for HTMLButtonElement
        // while our public API exposes native <input> attributes, so the
        // handler generics are mutually incompatible at the type level even
        // though they're fine at runtime (each side receives its own DOM
        // event). Cast once, at the boundary.
        {...(rest as unknown as Partial<ComponentProps<typeof SdkCheckbox>>)}
        // Native <input> types value as string | number | readonly string[];
        // a checkbox submits a string — narrow once, at the boundary.
        value={value as string | undefined}
      >
        <CheckboxIndicator aria-hidden="true">✓</CheckboxIndicator>
      </SdkCheckbox>
      <span>{label}</span>
    </label>
  );
}
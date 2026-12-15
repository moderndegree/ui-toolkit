import {
  Checkbox as SdkCheckbox,
  CheckboxIndicator,
} from '@ui-sdk/react/checkbox';
import type { ComponentProps, InputHTMLAttributes } from 'react';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  label: string;
  /**
   * Fires with the new checked state — the same contract as `Switch`.
   * The SDK reports check state as `CheckedState` instead of raising a DOM
   * event, and an earlier version synthesized a `ChangeEvent` object to
   * mimic native inputs; that object had no `preventDefault`,
   * `nativeEvent`, or `currentTarget`, so consumers were lied to. This
   * component now tells the truth instead.
   */
  onChange?: (checked: boolean) => void;
}

/**
 * `checked`, `defaultChecked`, `name`, `value`, `disabled`, `required`, …
 * pass through to the SDK, which controls the hidden native input that
 * participates in form submission.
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
        onCheckedChange={(next) => onChange?.(next === true)}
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
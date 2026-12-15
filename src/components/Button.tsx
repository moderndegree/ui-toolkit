import { Button as SdkButton } from '@ui-sdk/react/button';
import type { ButtonHTMLAttributes, MouseEvent } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  /**
   * Marks the button busy: `aria-busy` + the SDK's `aria-disabled`, presses
   * are refused (a form can't double-submit), and — unlike native
   * `disabled` — the button keeps focus and stays in the tab order, matching
   * the SDK's own pending model. An earlier version set native `disabled`
   * here, which dropped focus on click.
   */
  loading?: boolean;
}

export function Button({
  variant = 'primary',
  loading = false,
  disabled,
  className = '',
  children,
  onClick,
  ...rest
}: ButtonProps) {
  return (
    <SdkButton
      className={`btn btn--${variant}${className ? ` ${className}` : ''}`}
      disabled={disabled || loading}
      // The SDK renders aria-disabled (not native disabled) when a disabled
      // button must stay focusable — exactly the busy-button contract.
      focusableWhenDisabled={loading}
      aria-busy={loading ? 'true' : undefined}
      onClick={(event) => {
        // The SDK types its press event as MouseEvent<HTMLElement> because a
        // Button part can render as a link; in our usage it always renders a
        // <button>, so the narrowing is safe. The event itself is a real
        // React synthetic MouseEvent — nothing is synthesized. While
        // `loading` is set the SDK refuses the press before this handler
        // runs, so `onClick` cannot fire twice.
        onClick?.(event as MouseEvent<HTMLButtonElement>);
      }}
      {...rest}
    >
      {children}
    </SdkButton>
  );
}
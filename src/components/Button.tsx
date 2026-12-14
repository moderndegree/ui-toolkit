import { Button as SdkButton } from '@ui-sdk/react/button';
import type { ButtonHTMLAttributes, MouseEvent } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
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
      aria-busy={loading ? 'true' : undefined}
      onClick={(event) => {
        // The SDK types its press event as MouseEvent<HTMLElement> because a
        // Button part can render as a link; in our usage it always renders a
        // <button>, so the narrowing is safe. The event itself is a real
        // React synthetic MouseEvent — nothing is synthesized.
        onClick?.(event as MouseEvent<HTMLButtonElement>);
      }}
      {...rest}
    >
      {children}
    </SdkButton>
  );
}
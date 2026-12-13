import { Button as SdkButton } from '@ui-sdk/react/button';
import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';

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
        onClick?.(event as unknown as MouseEvent<HTMLButtonElement>);
      }}
      {...(rest as Record<string, unknown>)}
    >
      {children as ReactNode}
    </SdkButton>
  );
}

import type { ReactNode } from 'react';

export interface AlertProps {
  variant?: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  children: ReactNode;
}

const ROLE_BY_VARIANT = {
  info: 'status',
  success: 'status',
  warning: 'alert',
  error: 'alert',
} as const;

export function Alert({ variant = 'info', title, children }: AlertProps) {
  return (
    <div role={ROLE_BY_VARIANT[variant]} className={`alert alert--${variant}`}>
      {title ? <strong className="alert__title">{title}</strong> : null}
      <span className="alert__message">{children}</span>
    </div>
  );
}

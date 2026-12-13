import { useId } from 'react';
import type { InputHTMLAttributes } from 'react';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
}

export function Checkbox({ label, id, className = '', ...rest }: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div className={`field field--check${className ? ` ${className}` : ''}`}>
      <input type="checkbox" id={inputId} className="input-checkbox" {...rest} />
      <label htmlFor={inputId}>{label}</label>
    </div>
  );
}

import { useId, useState } from 'react';

export interface SwitchProps {
  label: string;
  defaultChecked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
}

export function Switch({
  label,
  defaultChecked = false,
  disabled = false,
  onChange,
}: SwitchProps) {
  const [checked, setChecked] = useState(defaultChecked);
  const id = useId();
  return (
    <button
      type="button"
      id={id}
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      className="switch"
      onClick={() => {
        const next = !checked;
        setChecked(next);
        onChange?.(next);
      }}
    >
      <span className="switch__track" aria-hidden="true">
        <span className="switch__thumb" />
      </span>
      <span className="switch__label">{label}</span>
    </button>
  );
}
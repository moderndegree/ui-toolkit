import { Switch as SdkSwitch, SwitchThumb } from '@ui-sdk/react/switch';

export interface SwitchProps {
  label: string;
  /** Controlled checked state. Omit for uncontrolled use with `defaultChecked`. */
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
}

export function Switch({
  label,
  checked,
  defaultChecked = false,
  disabled = false,
  onChange,
}: SwitchProps) {
  return (
    <label className="switch">
      <span className="switch__label">{label}</span>
      <SdkSwitch
        className="switch__control"
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        onCheckedChange={(next) => onChange?.(next === true)}
      >
        <SwitchThumb />
      </SdkSwitch>
    </label>
  );
}
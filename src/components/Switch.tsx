import { Switch as SdkSwitch, SwitchThumb } from '@ui-sdk/react/switch';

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
  return (
    <label className="switch">
      <span className="switch__label">{label}</span>
      <SdkSwitch
        className="switch__control"
        defaultChecked={defaultChecked}
        disabled={disabled}
        onCheckedChange={(next) => onChange?.(next === true)}
      >
        <SwitchThumb />
      </SdkSwitch>
    </label>
  );
}

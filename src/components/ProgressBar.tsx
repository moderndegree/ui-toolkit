import {
  Progress,
  ProgressIndicator,
  ProgressTrack,
} from '@ui-sdk/react/progress';

export interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
}

export function ProgressBar({
  value,
  max = 100,
  label = 'Progress',
}: ProgressBarProps) {
  const clamped = Math.min(max, Math.max(0, value));
  return (
    <Progress
      className="progress"
      value={clamped}
      max={max}
      aria-label={label}
    >
      <ProgressTrack className="progress__track">
        <ProgressIndicator className="progress__fill" />
      </ProgressTrack>
    </Progress>
  );
}

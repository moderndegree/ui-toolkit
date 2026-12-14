---
title: ProgressBar
---

# ProgressBar

Determinate progress bar with `role="progressbar"` and
`aria-valuenow` / `aria-valuemin` / `aria-valuemax`. The value is clamped
to the 0–max range.

<ComponentPreview slug="progress-bar" label="ProgressBar" />

## Usage

```tsx
<ProgressBar value={40} label="Upload progress" />
```

## Props

| Prop | Type | Default |
| --- | --- | --- |
| `value` | `number` | Required, clamped to 0–max |
| `max` | `number` | `100` |
| `label` | `string` | `'Progress'` |

## Accessibility

- Standard progressbar semantics with an accessible name; assistive tech
  announces the current value against min/max.

> Source: [`src/components/ProgressBar.tsx`](https://github.com/moderndegree/ui-toolkit/blob/master/src/components/ProgressBar.tsx) — SDK-composed

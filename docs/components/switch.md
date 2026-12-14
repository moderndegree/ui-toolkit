---
title: Switch
---

# Switch

Toggle button using `role="switch"` with live `aria-checked` state. Unlike
Checkbox, Switch exposes its own callback signature — a plain boolean —
instead of a DOM event.

<ComponentPreview slug="switch" label="Switch" />

## Usage

```tsx
<Switch label="Dark mode" onChange={(on) => theme.set(on)} />
```

## Props

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | Required |
| `defaultChecked` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |
| `onChange` | `(checked: boolean) => void` | – |

## Accessibility

- `role="switch"` communicates the on/off nature to assistive tech.
- `aria-checked` updates live as the control toggles.

> Source: [`src/components/Switch.tsx`](https://github.com/moderndegree/ui-toolkit/blob/master/src/components/Switch.tsx) — SDK-composed

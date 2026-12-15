---
title: Switch
---

# Switch

Toggle button using `role="switch"` with live `aria-checked` state. Like
Checkbox, it reports state through a plain boolean callback rather than a
DOM event — that is the contract the SDK provides.

<ComponentPreview slug="switch" label="Switch" />

## Usage

```tsx
<Switch label="Dark mode" onChange={(on) => theme.set(on)} />
```

## Props

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | Required |
| `checked` | `boolean` | – |
| `defaultChecked` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |
| `onChange` | `(checked: boolean) => void` | – |

## Accessibility

- `role="switch"` communicates the on/off nature to assistive tech.
- `aria-checked` updates live as the control toggles.

> Source: [`src/components/Switch.tsx`](https://github.com/moderndegree/ui-toolkit/blob/master/src/components/Switch.tsx) — SDK-composed

---
title: Button
---

# Button

Action button with `primary` / `secondary` variants and a loading state.
Composed from the SDK's `button` part, which owns press handling; `onClick`
receives a real React `MouseEvent`.

<ComponentPreview slug="button" label="Button" />

## Usage

```tsx
<Button onClick={save}>Save</Button>
<Button variant="secondary">Cancel</Button>
<Button loading>Saving…</Button>
```

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary'` | `'primary'` | Visual style |
| `loading` | `boolean` | `false` | Disables the button and sets `aria-busy="true"` |

Accepts all native `<button>` attributes.

## Accessibility

- Native `<button>` semantics: focusable, Enter/Space activation.
- `loading` sets `aria-busy` and disables the control, so a form can't
  double-submit while an action is in flight.

> Source: [`src/components/Button.tsx`](https://github.com/moderndegree/ui-toolkit/blob/master/src/components/Button.tsx) — SDK-composed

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
| `loading` | `boolean` | `false` | Busy state: `aria-busy` + `aria-disabled`, presses refused, focus kept |

Accepts all native `<button>` attributes.

## Accessibility

- Native `<button>` semantics: focusable, Enter/Space activation.
- `loading` sets `aria-busy` and `aria-disabled` and refuses presses, so a
  form can't double-submit — but unlike native `disabled`, the button keeps
  focus and stays in the tab order (the SDK's busy-button contract).

> Source: [`src/components/Button.tsx`](https://github.com/moderndegree/ui-toolkit/blob/master/src/components/Button.tsx) — SDK-composed

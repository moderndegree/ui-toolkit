---
title: Modal
---

# Modal

Dialog with `role="dialog"`, `aria-modal="true"`, a labelled title
(`aria-labelledby`), Escape-to-close, and focus moved to the close button on
open. Built on the SDK's dialog part, which uses the native popover/top
layer where available and falls back to z-index stacking where it isn't.

<ComponentPreview slug="modal" label="Modal" />

## Usage

```tsx
<Modal open={open} title="Confirm" onClose={close}>
  <p>Are you sure?</p>
</Modal>
```

## Props

| Prop | Type | Notes |
| --- | --- | --- |
| `open` | `boolean` | Renders nothing when false |
| `title` | `string` | Becomes the dialog's accessible name |
| `onClose` | `() => void` | Fires from the close button and Escape |

## Accessibility

- `aria-modal` plus focus management keep screen-reader and keyboard users
  inside the dialog while it's open.
- Escape closes; the close button is the first focus target.

> Source: [`src/components/Modal.tsx`](https://github.com/moderndegree/ui-toolkit/blob/master/src/components/Modal.tsx) — SDK-composed

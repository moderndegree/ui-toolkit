---
title: Spinner
---

# Spinner

Indeterminate loading indicator exposed as `role="status"` with an
accessible name. Handcrafted — the SDK ships no equivalent.

<ComponentPreview slug="spinner" label="Spinner" />

## Usage

```tsx
<Spinner label="Loading results" />
```

## Props

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | `'Loading'` |

## Accessibility

- `role="status"` + `aria-label` announce the loading state without moving
  focus.
- The animation slows under `prefers-reduced-motion`.

> Source: [`src/components/Spinner.tsx`](https://github.com/moderndegree/ui-toolkit/blob/master/src/components/Spinner.tsx) — handcrafted

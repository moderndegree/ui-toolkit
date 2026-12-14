---
title: Alert
---

# Alert

Inline message with the right live-region role per severity: `error` and
`warning` render `role="alert"`, `info` and `success` render `role="status"`.
Handcrafted — the SDK ships no equivalent.

<ComponentPreview slug="alert" label="Alert" />

## Usage

```tsx
<Alert variant="error" title="Something broke">Could not reach the server.</Alert>
```

## Props

| Prop | Type | Default |
| --- | --- | --- |
| `variant` | `'info' \| 'success' \| 'warning' \| 'error'` | `'info'` |
| `title` | `string` | – |

## Accessibility

- Assertive (`alert`) for problems, polite (`status`) for routine updates —
  the severity map is the accessibility feature.

> Source: [`src/components/Alert.tsx`](https://github.com/moderndegree/ui-toolkit/blob/master/src/components/Alert.tsx) — handcrafted

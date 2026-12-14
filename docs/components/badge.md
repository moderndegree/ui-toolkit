---
title: Badge
---

# Badge

Compact status label in four variants. Handcrafted — the SDK ships no
equivalent.

<ComponentPreview slug="badge" label="Badge" />

## Usage

```tsx
<Badge>default</Badge>
<Badge variant="success">Active</Badge>
```

## Props

| Prop | Type | Default |
| --- | --- | --- |
| `variant` | `'default' \| 'success' \| 'warning' \| 'danger'` | `'default'` |

## Accessibility

- A plain `<span>`: purely visual, no semantics imposed. Don't use a badge
  as the only carrier of information — pair it with text.

> Source: [`src/components/Badge.tsx`](https://github.com/moderndegree/ui-toolkit/blob/master/src/components/Badge.tsx) — handcrafted

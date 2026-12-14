---
title: Tabs
---

# Tabs

Tabbed panels following the ARIA tabs pattern: roving `tabindex`,
`aria-selected`, `aria-controls`, and ArrowLeft/ArrowRight focus movement.

<ComponentPreview slug="tabs" label="Tabs" />

## Usage

```tsx
<Tabs
  tabs={[
    { id: 'a', label: 'Alpha', content: <p>First</p> },
    { id: 'b', label: 'Beta', content: <p>Second</p> },
  ]}
/>
```

## Props

| Prop | Type | Notes |
| --- | --- | --- |
| `tabs` | `Array<{ id: string; label: string; content: ReactNode }>` | Required |

## Accessibility

- The full ARIA tabs pattern is implemented by the SDK's `tabs` part:
  one tab stop for the list, arrow-key movement, and panels linked with
  `aria-controls`/`aria-labelledby`.

> Source: [`src/components/Tabs.tsx`](https://github.com/moderndegree/ui-toolkit/blob/master/src/components/Tabs.tsx) — SDK-composed

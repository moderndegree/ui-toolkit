---
title: Accordion
---

# Accordion

Expandable sections; several can be open at once. Headers are buttons with
`aria-expanded`, panels are labelled regions.

<ComponentPreview slug="accordion" label="Accordion" />

## Usage

```tsx
<Accordion
  items={[{ id: 'ship', title: 'Shipping', content: <p>2-day delivery.</p> }]}
/>
```

## Props

| Prop | Type | Notes |
| --- | --- | --- |
| `items` | `Array<{ id: string; title: string; content: ReactNode }>` | Required |
| `multiple` | `boolean` | Defaults to `true` — several sections stay open. Pass `false` for one-at-a-time (the SDK's own default). |

## Accessibility

- Each header is a real `<button>` with `aria-expanded` state.
- Panels are labelled regions tied to their header.

> Source: [`src/components/Accordion.tsx`](https://github.com/moderndegree/ui-toolkit/blob/master/src/components/Accordion.tsx) — SDK-composed

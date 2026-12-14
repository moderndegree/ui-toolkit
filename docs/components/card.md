---
title: Card
---

# Card

Bordered surface with optional title and footer. Handcrafted — the SDK
ships no equivalent.

<ComponentPreview slug="card" label="Card" />

## Usage

```tsx
<Card title="Pro plan" footer={<Badge>Active</Badge>}>
  $29 per month.
</Card>
```

## Props

| Prop | Type | Notes |
| --- | --- | --- |
| `title` | `string?` | Renders as an `h3` |
| `footer` | `ReactNode?` | Footer slot |

## Accessibility

- Renders as a `<section>`; the title is a real heading, so cards remain
  navigable by heading structure.

> Source: [`src/components/Card.tsx`](https://github.com/moderndegree/ui-toolkit/blob/master/src/components/Card.tsx) — handcrafted

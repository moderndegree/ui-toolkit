---
title: Input
---

# Input

Labeled text field. With an `error`, the message is linked via
`aria-describedby` and the input gets `aria-invalid="true"`. The SDK renders
a real `<input>` and forwards `onChange`, `value` and `defaultValue` to it —
so events are genuine DOM events and controlled/uncontrolled semantics work
as they do natively.

<ComponentPreview slug="input" label="Input" />

## Usage

```tsx
<Input label="Email" type="email" value={email} onChange={onChange} />
<Input label="Email" error="Enter a valid email address." />
```

## Props

| Prop | Type | Notes |
| --- | --- | --- |
| `label` | `string` | Required, wired with `htmlFor` |
| `error` | `string?` | Renders error text + `aria-invalid` |

Accepts all native `<input>` attributes.

## Accessibility

- The label is programmatically associated with the field.
- Errors are announced via `aria-describedby` and marked with
  `aria-invalid`; the message is a live region (`role="alert"`), so it is
  announced when it appears. A caller's own `aria-describedby` is
  preserved — the error id is appended, never substituted.

> Source: [`src/components/Input.tsx`](https://github.com/moderndegree/ui-toolkit/blob/master/src/components/Input.tsx) — SDK-composed

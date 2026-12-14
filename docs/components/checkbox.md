---
title: Checkbox
---

# Checkbox

Native checkbox with a programmatic label. The SDK renders a hidden native
input that takes part in form submission; `checked`, `defaultChecked`,
`name`, `value`, `disabled` and `required` all pass through, so controlled
and uncontrolled usage both work.

<ComponentPreview slug="checkbox" label="Checkbox" />

## Usage

```tsx
<Checkbox label="Subscribe" checked={on} onChange={(e) => setOn(e.target.checked)} />
```

## Props

| Prop | Type | Notes |
| --- | --- | --- |
| `label` | `string` | Required |
| `onChange` | `ChangeEventHandler` | Bridged event carrying `target.checked`, `name` and `value` |

Accepts all native `<input type="checkbox">` attributes except `type`.

## Accessibility

- `role="checkbox"` with live `aria-checked` state.
- The label wraps the control, so the accessible name is always associated.

> Note: the SDK reports check state as `CheckedState` rather than raising a
> DOM event, so `Checkbox` bridges that to the native `ChangeEvent` shape —
> the one place in the toolkit where an event object is synthesized.
>
> Source: [`src/components/Checkbox.tsx`](https://github.com/moderndegree/ui-toolkit/blob/master/src/components/Checkbox.tsx) — SDK-composed

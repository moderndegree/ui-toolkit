---
title: Checkbox
---

# Checkbox

Checkbox with a programmatic label. The SDK renders a hidden native input
that takes part in form submission; `checked`, `defaultChecked`, `name`,
`value`, `disabled` and `required` all pass through, so controlled and
uncontrolled usage both work. Like Switch, it reports its state through a
plain boolean callback rather than a DOM event.

<ComponentPreview slug="checkbox" label="Checkbox" />

## Usage

```tsx
<Checkbox label="Subscribe" checked={on} onChange={setOn} />
```

## Props

| Prop | Type | Notes |
| --- | --- | --- |
| `label` | `string` | Required |
| `onChange` | `(checked: boolean) => void` | Fires with the new checked state |

Accepts all native `<input type="checkbox">` attributes except `type` and
`onChange`.

## Accessibility

- `role="checkbox"` with live `aria-checked` state.
- The label wraps the control, so the accessible name is always associated.

> Note: an earlier version of this component bridged the SDK's check state
> to a synthesized `ChangeEvent`; that object had no `preventDefault`,
> `nativeEvent` or `currentTarget`, which lied about its nature. `Checkbox`
> now tells the truth: `onChange` delivers the checked boolean directly —
> the same contract as `Switch`. Nothing in the toolkit synthesizes event
> objects.
>
> Source: [`src/components/Checkbox.tsx`](https://github.com/moderndegree/ui-toolkit/blob/master/src/components/Checkbox.tsx) — SDK-composed
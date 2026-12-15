# UI Toolkit

![CI](https://github.com/moderndegree/ui-toolkit/actions/workflows/ci.yml/badge.svg)

An accessible React component library with a live demo showcasing every component.

**Docs:** [moderndegree.github.io/ui-toolkit](https://moderndegree.github.io/ui-toolkit/) · **Live demo:** [/demo/](https://moderndegree.github.io/ui-toolkit/demo/)

- **Stack:** React 19 + TypeScript, built with Vite 8
- **Built on:** Vercel UI SDK (`@ui-sdk/react` + `@ui-sdk/core` 0.1.0-beta.25, pinned to the exact version). Button, Input, Checkbox, Switch, Tabs, Accordion, Modal (Dialog) and ProgressBar are composed from SDK parts, which own the interaction, focus and ARIA behavior; Badge, Alert, Card and Spinner are handcrafted because the SDK ships no equivalents.
- **Tests:** Vitest + React Testing Library + vitest-axe (accessibility sweep per component)
- **Accessibility:** WCAG-minded defaults — real roles, labels, keyboard support, `aria-*` state, and an axe check in the test suite for every component

## Getting started

```bash
npm install
npm run dev     # demo showcase at http://localhost:5173
npm test        # vitest run (36 tests, incl. axe)
npm run build   # typecheck (tsc) + production build
```

The demo app in `src/demo/App.tsx` renders every component live. Components live in
`src/components/` and are all exported from `src/components/index.ts`:

```tsx
import { Button, Modal, Tabs } from './components';
```

## Engineering

- **CI** (`.github/workflows/ci.yml`) runs `npm ci`, the typecheck + production build, and the full test suite on every push and pull request, across Node 22, 24 and 26.
- **Dependencies**: the `@ui-sdk` beta is pinned to an exact version so a fresh install can't drift onto a breaking beta; Dependabot (`.github/dependabot.yml`) opens weekly PRs for everything else.
- **Test environment**: `src/setupTests.ts` emulates a browser without the Popover API for jsdom (see the comment there) so SDK dialogs render visibly in tests.

## Components

### Button

Action button with `primary` / `secondary` variants and a loading state.

```tsx
<Button onClick={save}>Save</Button>
<Button variant="secondary">Cancel</Button>
<Button loading>Saving…</Button>
```

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary'` | `'primary'` | Visual style |
| `loading` | `boolean` | `false` | Busy state: `aria-busy` + `aria-disabled`, presses refused, focus kept |

Accepts all native `<button>` attributes.

### Badge

Compact status label.

```tsx
<Badge>default</Badge>
<Badge variant="success">Active</Badge>
```

| Prop | Type | Default |
| --- | --- | --- |
| `variant` | `'default' \| 'success' \| 'warning' \| 'danger'` | `'default'` |

### Alert

Inline message with the right live-region role per severity: `error` and `warning`
render `role="alert"`, `info` and `success` render `role="status"`.

```tsx
<Alert variant="error" title="Something broke">Could not reach the server.</Alert>
```

| Prop | Type | Default |
| --- | --- | --- |
| `variant` | `'info' \| 'success' \| 'warning' \| 'error'` | `'info'` |
| `title` | `string` | – |

### Input

Labeled text field. With an `error`, the message is linked via `aria-describedby` and
the input gets `aria-invalid="true"`.

```tsx
<Input label="Email" type="email" value={email} onChange={onChange} />
<Input label="Email" error="Enter a valid email address." />
```

| Prop | Type | Notes |
| --- | --- | --- |
| `label` | `string` | Required, wired with `htmlFor` |
| `error` | `string?` | Renders error text + `aria-invalid` |

Accepts all native `<input>` attributes.

### Checkbox

Checkbox with a programmatic label; reports its state as a plain boolean
(same contract as Switch — no synthesized event objects).

```tsx
<Checkbox label="Subscribe" checked={on} onChange={setOn} />
```

Accepts all native `<input type="checkbox">` attributes except `type` and
`onChange`.

### Switch

Toggle button using `role="switch"` with live `aria-checked` state.

```tsx
<Switch label="Dark mode" onChange={(on) => theme.set(on)} />
```

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | Required |
| `checked` | `boolean` | – |
| `defaultChecked` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |

### Tabs

Tabbed panels following the ARIA tabs pattern: roving `tabindex`, `aria-selected`,
`aria-controls`, and ArrowLeft/ArrowRight focus movement.

```tsx
<Tabs
  tabs={[
    { id: 'a', label: 'Alpha', content: <p>First</p> },
    { id: 'b', label: 'Beta', content: <p>Second</p> },
  ]}
/>
```

### Accordion

Expandable sections; several can be open at once (`multiple` defaults to
`true`; pass `false` for one-at-a-time). Headers are buttons with
`aria-expanded`, panels are labelled regions.

```tsx
<Accordion
  items={[{ id: 'ship', title: 'Shipping', content: <p>2-day delivery.</p> }]}
/>
```

### Modal

Dialog with `role="dialog"`, `aria-modal="true"`, a labelled title
(`aria-labelledby`), Escape-to-close, and focus moved to the close button on open.

```tsx
<Modal open={open} title="Confirm" onClose={close}>
  <p>Are you sure?</p>
</Modal>
```

| Prop | Type | Notes |
| --- | --- | --- |
| `open` | `boolean` | Renders nothing when false |
| `title` | `string` | Becomes the dialog's accessible name |
| `onClose` | `() => void` | Fires from the close button and Escape |

### Card

Bordered surface with optional title and footer.

```tsx
<Card title="Pro plan" footer={<Badge>Active</Badge>}>
  $29 per month.
</Card>
```

### Spinner

Indeterminate loading indicator exposed as `role="status"` with an accessible name.

```tsx
<Spinner label="Loading results" />
```

### ProgressBar

Determinate progress bar with `role="progressbar"` and
`aria-valuenow` / `aria-valuemin` / `aria-valuemax`.

```tsx
<ProgressBar value={40} label="Upload progress" />
```

| Prop | Type | Default |
| --- | --- | --- |
| `value` | `number` | Required, clamped to 0–max |
| `max` | `number` | `100` |
| `label` | `string` | `'Progress'` |

## Accessibility

- Every component ships with the correct ARIA role, name and state out of the box.
- Keyboard support: buttons and switches are natively focusable, tabs support arrow
  keys, the modal closes on Escape.
- `src/components/accessibility.test.tsx` runs an axe scan over every component and
  fails on any violation, so regressions are caught in CI.
- Under `prefers-reduced-motion`, transitions are disabled and the spinner
  swaps its rotation for a gentle opacity pulse — it still signals loading.

## Testing

```bash
npm test
```

36 tests across 11 files: behavior per component plus a per-component axe sweep.
Run with Vitest 5, jsdom, React Testing Library and vitest-axe.

## License

MIT
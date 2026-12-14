# Getting started

## Run the demo

The interactive showcase renders every component live:

```bash
npm install
npm run dev     # http://localhost:5173
```

A prebuilt demo is also deployed with this site at
[/demo/](https://moderndegree.github.io/ui-toolkit/demo/).

## Use the components

Components live in `src/components/` and are all exported from the barrel:

```tsx
import { Button, Modal, Tabs } from './components';
```

Each component accepts the native element attributes you'd expect (`<button>`,
`<input>`, …) plus the props documented on its page. Events are real DOM
events — `onChange` on `Input` receives a genuine `ChangeEvent` with a real
`target`, not a fabricated one.

## Develop

```bash
npm test        # Vitest: 30 tests, incl. a per-component axe sweep
npm run build   # typecheck (tsc --noEmit) + production build
```

## Project layout

```
src/
  components/       # the 12 components, one file each + colocated tests
  demo/App.tsx      # the interactive showcase
  styles.css        # component + showcase styles, CSS custom properties
docs/               # this VitePress site
.github/workflows/  # CI (test + build) and Pages (docs + demo deploy)
```

## Built on

Eight components are composed from [Vercel UI SDK](https://ui-sdk.vercel.app)
parts (`@ui-sdk/react` + `@ui-sdk/core`, pinned to `0.1.0-beta.25`): the SDK
owns interaction, focus management and ARIA wiring. Badge, Alert, Card and
Spinner are handcrafted because the SDK ships no equivalents. See
[Built with a local AI](/about) for how the project was made.
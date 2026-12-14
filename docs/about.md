# Built with a local AI

> The human directs, the model implements, and tests and CI arbitrate.
> Nothing merges on trust.

This repository — the twelve components, the test suite, the CI, the
hardening pass, and this site itself — was built in agent sessions driven by
a **local Qwen 4 model**. No cloud inference is involved at any step.

## The model

| | |
| --- | --- |
| Model | Qwen 4, 35B parameters, Q4 quantization (`qwen4-35b-q4`) |
| Where it runs | On the maintainer's Linux machine, served through a local endpoint |
| Orchestration | [Hermes Agent](https://hermes-agent.nousresearch.com) for review, debugging, and the CI/PR loop; opencode as the coding harness |

The quantized checkpoint is the point: a 35B model at 4-bit runs on
prosumer hardware, and the workflow below is designed around what such a
model does well (implementation against clear specs, review, iteration) and
what it doesn't (long-horizon judgment — that stays with the human).

## The loop

1. **Direct.** The maintainer states an intent — "harden the SDLC", "make a
   docs site", "put on your designer hat".
2. **Implement.** The model reads the codebase, forms a plan, and writes the
   change — preferring verified behavior over assumed behavior at every
   step.
3. **Arbitrate.** The test suite, the typechecker, the build, and CI decide
   whether the change lands. The model's own claims are treated as
   untrusted until a tool confirms them.

## What an agent session did here (December 2026)

Concretely, in one hardening pass over this repository:

- Reviewed the full codebase and flagged the issues that mattered:
  fabricated `ChangeEvent` objects behind the `Input`/`Checkbox` adapters,
  a jsdom workaround living in `Modal`'s production code, and a caret range
  on a beta SDK dependency.
- Root-caused the dialog test problem through the SDK's source: jsdom
  implements the CSS side of the Popover API but not the JS side, so SDK
  dialogs were permanently hidden in tests. The workaround moved to
  `setupTests.ts`, where it's feature-detected and documented.
- Replaced the fabricated events with real DOM event pass-through, pinned
  the beta dependency, and made the demo's upload timer StrictMode-safe.
- Stood up CI (Node 22/24/26), Dependabot, and a branch → PR → CI → merge
  loop — then ran this repository's own change through that loop.
- Secret-scanned the full git history before making the repository public.
- Built this VitePress site and its GitHub Pages deployment.

## It still makes mistakes

One regression test added in that session was itself buggy — it never wired
up the `onClick` it was asserting on. The suite caught it before merge, and
the test was fixed. That's not a footnote; it's the design. The guarantee
comes from the loop, not from the model.

## Reproduce it

```bash
npm install
npm test        # 30 tests, incl. a per-component axe sweep
npm run dev     # interactive demo at http://localhost:5173
```

The prebuilt demo ships with this site at
[/demo/](https://moderndegree.github.io/ui-toolkit/demo/).
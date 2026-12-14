<script setup lang="ts">
import { useData, withBase } from 'vitepress';
import { computed } from 'vue';

// The specimen switch is live: it mirrors the site's actual color scheme.
const { isDark } = useData();
const switchOn = computed(() => isDark.value);

// The demo is a static Vite app assembled after the VitePress build —
// not a docs route — so links to it must be absolute to escape the SPA
// router (a relative /demo/ link 404s in-app).
const DEMO_URL = 'https://moderndegree.github.io/ui-toolkit/demo/';

const components = [
  { n: '01', slug: 'button', name: 'Button', role: 'Actions, with loading state', src: 'SDK' },
  { n: '02', slug: 'input', name: 'Input', role: 'Labeled field, error wiring', src: 'SDK' },
  { n: '03', slug: 'checkbox', name: 'Checkbox', role: 'Native semantics, form-ready', src: 'SDK' },
  { n: '04', slug: 'switch', name: 'Switch', role: 'role="switch" toggle', src: 'SDK' },
  { n: '05', slug: 'tabs', name: 'Tabs', role: 'ARIA tabs pattern', src: 'SDK' },
  { n: '06', slug: 'accordion', name: 'Accordion', role: 'Expandable regions', src: 'SDK' },
  { n: '07', slug: 'modal', name: 'Modal', role: 'Dialog, focus + Escape', src: 'SDK' },
  { n: '08', slug: 'progress-bar', name: 'ProgressBar', role: 'Determinate progress', src: 'SDK' },
  { n: '09', slug: 'badge', name: 'Badge', role: 'Compact status label', src: 'Handcrafted' },
  { n: '10', slug: 'alert', name: 'Alert', role: 'Live-region messages', src: 'Handcrafted' },
  { n: '11', slug: 'card', name: 'Card', role: 'Bordered surface', src: 'Handcrafted' },
  { n: '12', slug: 'spinner', name: 'Spinner', role: 'Indeterminate status', src: 'Handcrafted' },
];

const built = [
  {
    n: '01',
    title: 'SDK-composed',
    text: 'Eight components built on Vercel UI SDK parts that own focus, interaction and ARIA wiring — so the behavior is someone\u2019s full-time job, not yours.',
    link: withBase('/getting-started'),
    label: 'How it\u2019s put together',
  },
  {
    n: '02',
    title: 'Axe in CI',
    text: '30 Vitest tests including a per-component axe sweep, plus typecheck and build on every push across Node 22, 24 and 26. Regressions fail the build.',
    link: 'https://github.com/moderndegree/ui-toolkit/actions',
    label: 'See the runs',
  },
  {
    n: '03',
    title: 'Local Qwen 4',
    text: 'Implemented in agent sessions by a local 35B Q4 model \u2014 no cloud inference. Tests and CI, not trust, are the guarantee.',
    link: withBase('/about'),
    label: 'Read the write-up',
  },
];
</script>

<template>
  <div class="home">
    <!-- Hero -->
    <section class="hero">
      <div class="hero-copy">
        <p class="kicker">React 19 · TypeScript · Vite 8 · WCAG-minded</p>
        <h1>Twelve components.<br />Zero axe violations.</h1>
        <p class="lede">
          An accessible React component library composed on Vercel&rsquo;s UI
          SDK: real ARIA behavior, keyboard support, and a per-component axe
          sweep in CI. Built end-to-end in agent sessions with a
          <a :href="withBase('/about')">local Qwen&nbsp;4 model</a>.
        </p>
        <div class="actions">
          <a class="cta" :href="withBase('/getting-started')">Get started</a>
          <a class="cta cta--ghost" :href="DEMO_URL">Live demo</a>
        </div>
      </div>

      <!-- Specimen: static mocks using the library\u2019s real style values,
           themed via specimen-local tokens for light and dark. -->
      <div class="specimen" aria-hidden="true">
        <div class="spec-row">
          <span class="spec-label">button</span>
          <span class="s-btn">Save changes</span>
          <span class="s-btn s-btn--ghost">Cancel</span>
          <span class="s-btn s-btn--disabled">Disabled</span>
        </div>
        <div class="spec-row">
          <span class="spec-label">badge</span>
          <span class="s-badge s-badge--default">default</span>
          <span class="s-badge s-badge--success">success</span>
          <span class="s-badge s-badge--warning">warning</span>
          <span class="s-badge s-badge--danger">danger</span>
        </div>
        <div class="spec-row spec-row--col">
          <span class="spec-label">progress</span>
          <span class="s-progress"><span class="s-progress__fill"></span></span>
        </div>
        <div class="spec-row">
          <span class="spec-label">switch</span>
          <span class="s-switch" :class="{ 's-switch--on': switchOn }"><span class="s-switch__thumb"></span></span>
          <span class="s-switch-text">Dark mode</span>
        </div>
        <p class="spec-caption">Specimen · src/styles.css</p>
      </div>
    </section>

    <!-- Component index -->
    <section class="index">
      <div class="index-head">
        <h2>The index</h2>
        <p>Eight composed from the SDK, four handcrafted. Each page carries usage, props and the accessibility notes.</p>
      </div>
      <ol class="index-grid">
        <li v-for="c in components" :key="c.slug">
          <a :href="withBase('/components/' + c.slug)">
            <span class="cell-top">
              <span class="num">{{ c.n }}</span>
              <span class="src" :class="c.src === 'SDK' ? 'src--sdk' : 'src--hand'">{{ c.src }}</span>
            </span>
            <span class="name">{{ c.name }}</span>
            <span class="role">{{ c.role }}</span>
          </a>
        </li>
      </ol>
    </section>

    <!-- Built strip -->
    <section class="built">
      <div v-for="b in built" :key="b.n" class="built-col">
        <span class="built-num">{{ b.n }}</span>
        <h3>{{ b.title }}</h3>
        <p>{{ b.text }}</p>
        <a :href="b.link">{{ b.label }} →</a>
      </div>
    </section>

    <!-- Footer strip -->
    <footer class="home-footer">
      <span>UI Toolkit · React 19 + TypeScript + Vite · docs on VitePress</span>
      <span>
        <a href="https://github.com/moderndegree/ui-toolkit">GitHub</a>
        ·
        <a :href="DEMO_URL">Demo</a>
      </span>
    </footer>
  </div>
</template>

<style scoped>
.home {
  color: var(--vp-c-text-1);
}

/* ---------- shared ---------- */

.kicker,
.spec-label,
.num,
.src,
.spec-caption,
.built-num,
.home-footer {
  font-family: var(--vp-font-family-mono);
}

/* ---------- hero ---------- */

.hero {
  display: grid;
  grid-template-columns: minmax(0, 7.5fr) minmax(0, 4.5fr);
  gap: 48px;
  align-items: center;
  max-width: 1160px;
  margin: 0 auto;
  padding: 56px 32px 56px;
}

.kicker {
  margin: 0 0 18px;
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
}

.hero h1 {
  margin: 0 0 16px;
  font-family: var(--ut-display);
  font-size: clamp(2.2rem, 4.2vw, 3.2rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.02em;
  text-wrap: balance;
}

.lede {
  margin: 0 0 24px;
  max-width: 34rem;
  font-size: 1.02rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.lede a {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: color-mix(in srgb, var(--accent) 45%, transparent);
}

.lede a:hover {
  text-decoration-color: var(--accent);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.cta {
  display: inline-block;
  padding: 11px 20px;
  border-radius: 8px;
  background: var(--accent);
  color: #fff;
  font-family: var(--ut-display);
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  transition: background 120ms ease;
}

.cta:hover {
  background: var(--accent-strong);
}

.cta--ghost {
  background: transparent;
  color: var(--vp-c-text-1);
  border: 1px solid var(--line);
}

.cta--ghost:hover {
  background: var(--line-soft);
}

/* ---------- specimen card (themed via specimen-local tokens) ---------- */

.specimen {
  /* Specimen-local tokens; themed below for dark mode. */
  --sp-bg: #fdfcf9;
  --sp-line: rgba(27, 26, 21, 0.16);
  --sp-label: #5b6672;
  --sp-ctl: #1c2430;
  --sp-ctl-text: #fdfcf9;
  --sp-track: #d9d5cb;

  background: var(--sp-bg);
  border: 1px solid var(--sp-line);
  border-radius: 12px;
  padding: 22px;
  display: grid;
  gap: 18px;
}

.dark .specimen {
  --sp-bg: #1f1e17;
  --sp-line: rgba(236, 233, 224, 0.18);
  --sp-label: #a8a192;
  --sp-ctl: #ece9e0;
  --sp-ctl-text: #1c1b16;
  --sp-track: #3a382f;
}

.spec-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.spec-row--col {
  flex-direction: column;
  align-items: stretch;
  gap: 8px;
}

.spec-label {
  flex: 0 0 100%;
  font-size: 0.64rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--sp-label);
}

.spec-row--col .spec-label {
  flex: 0 0 auto;
}

.s-btn {
  font: inherit;
  font-size: 0.82rem;
  font-weight: 600;
  padding: 7px 14px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: var(--sp-ctl);
  color: var(--sp-ctl-text);
}

.s-btn--ghost {
  background: transparent;
  color: var(--sp-ctl);
  border-color: color-mix(in srgb, var(--sp-ctl) 35%, transparent);
}

.s-btn--disabled {
  opacity: 0.45;
}

.s-badge {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 2px 10px;
  border-radius: 999px;
}

.s-badge--default { background: #eef0f3; color: var(--s-muted); }
.s-badge--success { background: #ecfdf3; color: #15803d; }
.s-badge--warning { background: #fefce8; color: #a16207; }
.s-badge--danger  { background: #fef2f2; color: #b91c1c; }

.s-progress {
  display: block;
  height: 6px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--sp-ctl) 15%, var(--sp-bg));
  overflow: hidden;
}

.s-progress__fill {
  display: block;
  width: 64%;
  height: 100%;
  border-radius: 999px;
  background: var(--sp-ctl);
}

.s-switch {
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
  border-radius: 999px;
  background: var(--sp-track);
  transition: background 150ms ease;
}

.s-switch--on {
  background: var(--sp-ctl);
}

.s-switch__thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #fff;
  transition: left 150ms ease;
}

.s-switch--on .s-switch__thumb {
  left: 18px;
}

.s-switch-text {
  font-size: 0.82rem;
  color: var(--sp-ctl);
}

.spec-caption {
  margin: 2px 0 0;
  font-size: 0.64rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--sp-label);
}

/* ---------- index ---------- */

.index {
  max-width: 1160px;
  margin: 0 auto;
  padding: 8px 32px 72px;
}

.index-head {
  max-width: 34rem;
  margin-bottom: 28px;
}

.index-head h2 {
  margin: 0 0 8px;
  font-family: var(--ut-display);
  font-size: 1.6rem;
  font-weight: 700;
  letter-spacing: -0.015em;
}

.index-head p {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 0.95rem;
  line-height: 1.6;
}

.index-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(255px, 1fr));
  border-top: 1px solid var(--line);
  border-left: 1px solid var(--line);
}

.index-grid li {
  border-right: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.index-grid a {
  display: flex;
  flex-direction: column;
  gap: 6px;
  height: 100%;
  padding: 18px;
  text-decoration: none;
  color: var(--vp-c-text-1);
  transition: background 120ms ease;
}

.index-grid a:hover {
  background: var(--accent-soft);
}

.cell-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.num {
  font-size: 0.7rem;
  color: var(--vp-c-text-2);
}

.src {
  font-size: 0.62rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 2px 8px;
  border-radius: 999px;
}

.src--sdk {
  color: var(--accent);
  background: var(--accent-soft);
}

.src--hand {
  color: var(--vp-c-text-2);
  background: var(--line-soft);
}

.name {
  font-family: var(--ut-display);
  font-size: 1.08rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.index-grid a:hover .name {
  color: var(--accent);
}

.role {
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
}

/* ---------- built strip ---------- */

.built {
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 32px 72px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
}

.built-col {
  border-top: 2px solid var(--ink);
  padding-top: 18px;
}

.built-num {
  display: block;
  font-size: 0.7rem;
  color: var(--accent);
  margin-bottom: 10px;
}

.built-col h3 {
  margin: 0 0 8px;
  font-family: var(--ut-display);
  font-size: 1.15rem;
  font-weight: 600;
}

.built-col p {
  margin: 0 0 12px;
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.built-col a {
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  color: var(--accent);
  text-decoration: none;
}

.built-col a:hover {
  text-decoration: underline;
}

/* ---------- footer ---------- */

.home-footer {
  max-width: 1160px;
  margin: 0 auto;
  padding: 20px 32px 40px;
  border-top: 1px solid var(--line-soft);
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.72rem;
  color: var(--vp-c-text-2);
}

.home-footer a {
  color: var(--vp-c-text-2);
  text-decoration: none;
}

.home-footer a:hover {
  color: var(--accent);
}

/* ---------- responsive ---------- */

@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
    padding-top: 48px;
    gap: 36px;
  }

  .built {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}
</style>
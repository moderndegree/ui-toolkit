import { defineConfig } from 'vitepress';

const components = [
  ['button', 'Button'],
  ['input', 'Input'],
  ['checkbox', 'Checkbox'],
  ['switch', 'Switch'],
  ['tabs', 'Tabs'],
  ['accordion', 'Accordion'],
  ['modal', 'Modal'],
  ['badge', 'Badge'],
  ['alert', 'Alert'],
  ['card', 'Card'],
  ['spinner', 'Spinner'],
  ['progress-bar', 'ProgressBar'],
] as const;

export default defineConfig({
  base: '/ui-toolkit/',
  title: 'UI Toolkit',
  description:
    'An accessible React component library, composed on Vercel UI SDK and built with a local AI model.',
  lastUpdated: true,
  head: [
    [
      'link',
      { rel: 'icon', type: 'image/svg+xml', href: '/ui-toolkit/favicon.svg' },
    ],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    [
      'link',
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    ],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap',
      },
    ],
  ],
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Components', link: '/components/button' },
      // Absolute URL on purpose: /demo/ is a static Vite app assembled
      // after the VitePress build, not a docs route — a relative link
      // gets intercepted by the SPA router and 404s in-app. target _self
      // keeps the docs↔demo round trip in one tab (the demo links back).
      {
        text: 'Demo',
        link: 'https://moderndegree.github.io/ui-toolkit/demo/',
        target: '_self',
      },
      { text: 'GitHub', link: 'https://github.com/moderndegree/ui-toolkit' },
    ],
    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Getting started', link: '/getting-started' },
          { text: 'Built with a local AI', link: '/about' },
        ],
      },
      {
        text: 'Components',
        items: components.map(([slug, name]) => ({
          text: name,
          link: `/components/${slug}`,
        })),
      },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/moderndegree/ui-toolkit' },
    ],
    editLink: {
      pattern: 'https://github.com/moderndegree/ui-toolkit/edit/master/docs/:path',
      text: 'Edit this page on GitHub',
    },
    outline: { level: [2, 3] },
    // The in-app 404 (unknown routes) renders Theme.NotFound — this is
    // its supported customization point. A 404.md file does NOT get
    // rendered for unknown routes; VitePress falls back to this component.
    notFound: {
      code: '404',
      title: 'Specimen missing.',
      quote:
        "This page doesn't exist, or it moved while we weren't looking.",
      linkText: '← Take me home',
    },
  },
});
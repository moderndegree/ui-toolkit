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
      { text: 'Demo', link: '/demo/' },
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
  },
});
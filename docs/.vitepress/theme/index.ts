import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import Home from './components/Home.vue';
import ComponentPreview from './components/ComponentPreview.vue';
import './custom.css';

export default {
  extends: DefaultTheme,
  // `satisfies Theme` keeps the hook names honest — a typo'd or invented
  // hook (like the old `enhance`) fails the build instead of silently
  // never running.
  enhanceApp({ app }) {
    app.component('Home', Home);
    app.component('ComponentPreview', ComponentPreview);
  },
} satisfies Theme;
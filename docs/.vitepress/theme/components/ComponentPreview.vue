<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { withBase } from 'vitepress';

const props = defineProps<{
  slug: string;
  label?: string;
}>();

const name = props.label ?? props.slug;
const src = withBase('/demo/') + '#' + props.slug;

// The demo iframe reports its content height; clamp to sane bounds so a
// tall component can't stretch the page forever.
const height = ref(240);

function onMessage(e: MessageEvent) {
  if (e.origin !== window.location.origin) return;
  const d = e.data as { type?: string; height?: number } | null;
  if (
    d &&
    d.type === 'ui-toolkit-preview-height' &&
    typeof d.height === 'number'
  ) {
    height.value = Math.min(Math.max(d.height, 140), 900);
  }
}

onMounted(() => window.addEventListener('message', onMessage));
onBeforeUnmount(() => window.removeEventListener('message', onMessage));
</script>

<template>
  <figure class="preview">
    <figcaption class="preview__bar">
      <span class="preview__dot" aria-hidden="true"></span>
      <span>Live preview — {{ name }}</span>
      <a class="preview__open" :href="src" target="_blank" rel="noopener">
        Open demo ↗
      </a>
    </figcaption>
    <div class="preview__frame">
      <iframe
        :src="src"
        :style="{ height: height + 'px' }"
        :title="`Interactive ${name} preview`"
        loading="lazy"
      ></iframe>
    </div>
  </figure>
</template>

<style scoped>
.preview {
  margin: 0 0 2.2rem;
  border: 1px solid var(--line);
  border-radius: 12px;
  overflow: hidden;
  background: var(--paper-raised);
}

.preview__bar {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 9px 14px;
  border-bottom: 1px solid var(--line-soft);
  font-family: var(--vp-font-family-mono);
  font-size: 0.66rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-2);
}

.preview__dot {
  flex: 0 0 auto;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
}

.preview__open {
  margin-left: auto;
  color: var(--ink-2);
  text-decoration: none;
  white-space: nowrap;
}

.preview__open:hover {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.preview__frame iframe {
  display: block;
  width: 100%;
  border: 0;
}
</style>
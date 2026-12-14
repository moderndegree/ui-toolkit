import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// jsdom implements the CSS side of the Popover API ([popover] elements get
// display: none) but not the JS side (no HTMLElement.showPopover), so the
// SDK's dialog — which always sets popover="manual" and wraps showPopover()
// in a try/catch — would stay permanently hidden in tests. Emulate a browser
// without Popover support: ignore the attribute wherever the SDK sets it.
// The SDK's own !supportsTopLayer() path then falls back to z-index stacking,
// exactly as it does in real browsers that predate the Popover API.
if (typeof HTMLElement !== 'undefined' && !('showPopover' in HTMLElement.prototype)) {
  const originalSetAttribute = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name: string, value: string) {
    if (name === 'popover') return;
    return originalSetAttribute.call(this, name, value);
  };
}

afterEach(() => {
  cleanup();
});
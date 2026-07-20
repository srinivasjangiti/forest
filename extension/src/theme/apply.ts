/**
 * Apply a palette to a host element (typically the companion's shadow root).
 *
 * CSS custom properties on the host cascade into the shadow DOM. The
 * companion reads them via var(--forest-*) in its shadow stylesheet.
 */

import type { Palette } from './palettes.js';

export function applyPalette(host: HTMLElement, palette: Palette): void {
  for (const [property, value] of Object.entries(palette)) {
    host.style.setProperty(property, value);
  }
}

export function clearPalette(host: HTMLElement, palette: Palette): void {
  for (const property of Object.keys(palette)) {
    host.style.removeProperty(property);
  }
}

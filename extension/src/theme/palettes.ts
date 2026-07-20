/**
 * Forest palettes per time-of-day, for the v1 ecosystem (forest).
 *
 * Per docs/DESIGN-LANGUAGE.md: warm color palette, no harsh whites,
 * no stark contrasts. The palettes below are CSS custom-property
 * dictionaries. The companion applies them via :host styles.
 *
 * Colors are deliberately desaturated and atmospheric. They are
 * intended to feel like a real forest at the given time of day,
 * not a designed "look."
 *
 * These palettes are part of the v1 visual system. They are not
 * placeholders. As the visual exploration evolves, the values
 * may shift, but the structure (per-time-of-day palette, applied
 * as CSS custom properties) stays.
 */

import type { TimeOfDay } from '../data/types.js';

export type Palette = {
  // Sky
  '--forest-sky-top': string;
  '--forest-sky-bottom': string;
  // Moon / sun
  '--forest-celestial-color': string;
  '--forest-celestial-glow': string;
  // Trees, layered (foreground, midground, background)
  '--forest-tree-fg': string;
  '--forest-tree-mg': string;
  '--forest-tree-bg': string;
  // Ground
  '--forest-ground': string;
  // Drifting elements (leaves, fireflies)
  '--forest-drift-1': string;
  '--forest-drift-2': string;
  '--forest-drift-3': string;
  // Text
  '--forest-text': string;
  '--forest-text-shadow': string;
  // Overall brightness multiplier
  '--forest-brightness': string;
};

const NIGHT: Palette = {
  '--forest-sky-top': '#0a0e1a',
  '--forest-sky-bottom': '#1a2236',
  '--forest-celestial-color': '#f4f1d8',
  '--forest-celestial-glow': 'rgba(244, 241, 216, 0.18)',
  '--forest-tree-fg': '#050810',
  '--forest-tree-mg': '#0c1220',
  '--forest-tree-bg': '#15203a',
  '--forest-ground': '#0a0e18',
  '--forest-drift-1': '#f4f1d8', // firefly
  '--forest-drift-2': '#9ec3a8', // pale leaf
  '--forest-drift-3': '#c8b8a0', // warm leaf
  '--forest-text': 'rgba(244, 241, 216, 0.92)',
  '--forest-text-shadow': 'rgba(10, 14, 26, 0.6)',
  '--forest-brightness': '1',
};

const DUSK: Palette = {
  '--forest-sky-top': '#2a1a3a',
  '--forest-sky-bottom': '#6e3a4a',
  '--forest-celestial-color': '#f0c890',
  '--forest-celestial-glow': 'rgba(240, 200, 144, 0.22)',
  '--forest-tree-fg': '#0a0610',
  '--forest-tree-mg': '#1a1224',
  '--forest-tree-bg': '#2a1f3a',
  '--forest-ground': '#100818',
  '--forest-drift-1': '#f0c890', // firefly
  '--forest-drift-2': '#c89070', // amber leaf
  '--forest-drift-3': '#a06050', // rust leaf
  '--forest-text': 'rgba(248, 232, 200, 0.94)',
  '--forest-text-shadow': 'rgba(20, 10, 30, 0.6)',
  '--forest-brightness': '1',
};

const DAWN: Palette = {
  '--forest-sky-top': '#7a6a8a',
  '--forest-sky-bottom': '#e0a888',
  '--forest-celestial-color': '#fff0d0',
  '--forest-celestial-glow': 'rgba(255, 240, 208, 0.35)',
  '--forest-tree-fg': '#0a0a14',
  '--forest-tree-mg': '#1a1828',
  '--forest-tree-bg': '#2e2a3a',
  '--forest-ground': '#0e0c14',
  '--forest-drift-1': '#fff0d0', // bright mote
  '--forest-drift-2': '#a8c890', // pale leaf
  '--forest-drift-3': '#e8b890', // peach leaf
  '--forest-text': 'rgba(60, 40, 30, 0.92)',
  '--forest-text-shadow': 'rgba(232, 184, 144, 0.5)',
  '--forest-brightness': '1',
};

const DAY: Palette = {
  '--forest-sky-top': '#a8c4d8',
  '--forest-sky-bottom': '#d8e4dc',
  '--forest-celestial-color': '#fff8e0',
  '--forest-celestial-glow': 'rgba(255, 248, 224, 0.25)',
  '--forest-tree-fg': '#0a1810',
  '--forest-tree-mg': '#1a2a1c',
  '--forest-tree-bg': '#2c4030',
  '--forest-ground': '#10180c',
  '--forest-drift-1': '#fff8e0', // bright speck
  '--forest-drift-2': '#90b888', // green leaf
  '--forest-drift-3': '#e0d090', // yellow leaf
  '--forest-text': 'rgba(20, 30, 20, 0.92)',
  '--forest-text-shadow': 'rgba(248, 244, 220, 0.6)',
  '--forest-brightness': '1',
};

export const FOREST_PALETTES: Record<TimeOfDay, Palette> = {
  night: NIGHT,
  dusk: DUSK,
  dawn: DAWN,
  day: DAY,
};

export function paletteFor(timeOfDay: TimeOfDay): Palette {
  return FOREST_PALETTES[timeOfDay];
}

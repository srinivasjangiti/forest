/**
 * Ecosystem registry. v1 ships forest only; the architecture supports more.
 *
 * Per docs/DESIGN-LANGUAGE.md: "Forest is the brand. Nature is the
 * interface." The user can later choose where they "live" — a Japanese
 * garden, a desert at sunset, a mountain valley. The interaction model
 * is identical. The companion reveals in the same way. The motion
 * follows the same language. The philosophy is constant; the
 * ecosystem is variable.
 *
 * In v1, this module exposes a single ecosystem. The shape is here
 * so that adding another ecosystem in a future release is a data
 * change, not an architecture change.
 */

import type { EcosystemSlug } from '../data/types.js';
import { FOREST_PALETTES } from './palettes.js';

export type Ecosystem = {
  slug: EcosystemSlug;
  name: string;
  description: string;
  palettes: typeof FOREST_PALETTES;
  // Future: scene composition, drift element shapes, ambient sound, etc.
};

export const ECOSYSTEMS: Record<EcosystemSlug, Ecosystem> = {
  forest: {
    slug: 'forest',
    name: 'Forest',
    description: 'A quiet northern forest. Trees layered against the sky. A small moon. Drifting leaves.',
    palettes: FOREST_PALETTES,
  },
};

export function ecosystem(slug: EcosystemSlug = 'forest'): Ecosystem {
  return ECOSYSTEMS[slug];
}

export function paletteForEcosystem(slug: EcosystemSlug): typeof FOREST_PALETTES {
  return ECOSYSTEMS[slug].palettes;
}

export function defaultEcosystem(): Ecosystem {
  return ECOSYSTEMS.forest;
}

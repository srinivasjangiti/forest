/**
 * Companion interface — what the rest of the codebase sees.
 *
 * The concrete implementation is the ForestCompanion class. This
 * interface exists so the pipeline can be wired without depending on
 * the DOM directly, and so future test doubles (e.g., a headless
 * companion) can substitute for it.
 */

import type { Observation } from '../data/types.js';

export type Companion = {
  reveal(observation: Observation): void;
  setAttentive(): void;
  setIdle(): void;
};

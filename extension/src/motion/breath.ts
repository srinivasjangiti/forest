/**
 * Breath — the slow scale/opacity oscillation that makes the forest feel alive.
 *
 * Per docs/MOTION-LANGUAGE.md: "The breath cycle is 8 to 15 seconds.
 * The breath is the slowest cause of motion. It is the reason a forest
 * you visit every day looks different from the one you visited a month
 * ago. Wait — the breath is one of the faster causes. The slowest is
 * the seasons. The breath is the texture of 'alive.'"
 *
 * The breath returns a value in [0, 1] sampled from a sine-like curve
 * with the given period. The companion applies this to opacity (or
 * scale) on a scene layer.
 *
 * AI activity quickens the breath slightly. Idle slows it.
 */

import type { CompanionMode } from '../data/types.js';

export const BREATH_PERIOD_IDLE_MS = 11_000;
export const BREATH_PERIOD_ATTENTIVE_MS = 7_500;

export function breathPeriodMs(mode: CompanionMode): number {
  switch (mode) {
    case 'attentive':
    case 'revealing':
      return BREATH_PERIOD_ATTENTIVE_MS;
    case 'idle':
    default:
      return BREATH_PERIOD_IDLE_MS;
  }
}

/**
 * A breath value in [0, 1], peaking at 0.5 in the middle of the cycle.
 * Smooth, continuous, never abrupt.
 */
export function breathValue(nowMs: number, periodMs: number): number {
  const phase = (nowMs % periodMs) / periodMs; // 0..1
  // cosine wave, shifted so phase=0 and phase=1 give 0
  return 0.5 - 0.5 * Math.cos(phase * Math.PI * 2);
}

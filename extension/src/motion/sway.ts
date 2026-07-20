/**
 * Sway — gentle bending of branches, grasses, reeds, driven by the wind.
 *
 * Per docs/MOTION-LANGUAGE.md: "Driven by an invisible wind, not by
 * user input. The wind has its own slow variation."
 *
 * Sway is a small rotation applied to an element. The rotation is
 * proportional to the current wind value. Different elements have
 * different sway gains, so the scene doesn't move in lockstep.
 */

import type { Wind } from '../util/wind.js';

export type SwayConfig = {
  /** Maximum rotation in degrees, applied at wind value = ±1. */
  maxRotationDeg: number;
  /** Per-element gain (multiplier on the wind value). */
  gain?: number;
  /** Per-element phase offset, in radians. */
  phase?: number;
  /** Damping — values < 1 soften the motion; values > 1 amplify it. */
  damping?: number;
};

export function swayRotation(wind: Wind, config: SwayConfig, nowMs: number): number {
  const gain = config.gain ?? 1;
  const phase = config.phase ?? 0;
  const damping = config.damping ?? 1;
  // small temporal smoothing — sin() prevents abrupt zero-crossings
  const oscillating = Math.sin(nowMs / 1100 + phase) * 0.08;
  return wind.value * config.maxRotationDeg * gain * damping + oscillating;
}

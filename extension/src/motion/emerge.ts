/**
 * Emerge — the moment a single line of plain language appears from
 * the scene. Per docs/MOTION-LANGUAGE.md §"The moment of revelation":
 *
 *   "When a dimension of an AI interaction is revealed, the line
 *    emerges from the scene. Not above it. Not beside it. From it.
 *    The exact mechanism is a design choice (a leaf unfurls, a
 *    firefly lands, a wisp rises, the moon brightens). The principle
 *    is fixed: the text belongs to the scene, not to the UI chrome.
 *    The text is part of the forest for a moment, then it fades,
 *    and the forest is the forest again."
 *
 * For M1, the mechanism is "the moon brightens" — a soft, slow
 * opacity-and-translate reveal under the moon, then a gentle fade.
 * Future versions may experiment with other mechanisms.
 *
 * The line is rendered as an absolutely-positioned element inside
 * the companion. This module returns the timing curve; the
 * companion component applies it via Web Animations API.
 */

export const EMERGE_DURATION_MS = 1400;
export const HOLD_DURATION_MS = 5200;
export const FADE_DURATION_MS = 1400;

export type EmergePhase = 'idle' | 'emerging' | 'holding' | 'fading';

/**
 * Returns the current phase and progress (0..1) for an observation
 * that started being revealed at `revealStartMs`. Used by the
 * companion to drive its reveal animation.
 */
export function emergeProgress(
  revealStartMs: number,
  nowMs: number = performance.now(),
): { phase: EmergePhase; progress: number } {
  const elapsed = nowMs - revealStartMs;
  if (elapsed < 0) return { phase: 'idle', progress: 0 };
  if (elapsed < EMERGE_DURATION_MS) {
    return { phase: 'emerging', progress: elapsed / EMERGE_DURATION_MS };
  }
  const holding = elapsed - EMERGE_DURATION_MS;
  if (holding < HOLD_DURATION_MS) {
    return { phase: 'holding', progress: holding / HOLD_DURATION_MS };
  }
  const fading = elapsed - EMERGE_DURATION_MS - HOLD_DURATION_MS;
  if (fading < FADE_DURATION_MS) {
    return { phase: 'fading', progress: fading / FADE_DURATION_MS };
  }
  return { phase: 'idle', progress: 1 };
}

/**
 * Easing for the emerge phase. Slow start, gentle finish. Cubic
 * ease-out with a slight tail.
 */
export function emergeEasing(progress: number): number {
  // ease-out cubic + a tiny ease at the very end
  return 1 - Math.pow(1 - progress, 3);
}

/**
 * Easing for the fade phase. Quick start, long tail.
 */
export function fadeEasing(progress: number): number {
  // ease-in cubic
  return Math.pow(progress, 2);
}

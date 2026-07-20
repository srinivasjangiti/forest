/**
 * Drift — the slow, non-linear movement of small elements (leaves,
 * fireflies, dust motes, petals).
 *
 * Per docs/MOTION-LANGUAGE.md: "Slow, non-linear movement of small
 * elements. Never linear. Always easing. Always slow. The drift is
 * the texture of 'alive' — without it, the scene is a still image."
 *
 * A drift is a Lissajous-like figure: x and y are independent slow
 * sines with different periods, producing a path that never quite
 * repeats. The drift is sampled by a DOM element; the element's
 * transform is set to (x, y).
 */

export type DriftConfig = {
  /** Center point of the drift, in element-local coordinates. */
  centerX: number;
  centerY: number;
  /** Amplitude of horizontal motion, in element-local units. */
  amplitudeX: number;
  /** Amplitude of vertical motion, in element-local units. */
  amplitudeY: number;
  /** Period of horizontal motion, in milliseconds. */
  periodX: number;
  /** Period of vertical motion, in milliseconds. */
  periodY: number;
  /** Phase offsets, in radians. Independent for x and y. */
  phaseX?: number;
  phaseY?: number;
};

export type DriftOffset = {
  x: number;
  y: number;
};

export function driftOffset(nowMs: number, config: DriftConfig): DriftOffset {
  const phaseX = (config.phaseX ?? 0) + (nowMs / config.periodX) * Math.PI * 2;
  const phaseY = (config.phaseY ?? 0) + (nowMs / config.periodY) * Math.PI * 2;
  return {
    x: config.centerX + Math.sin(phaseX) * config.amplitudeX,
    y: config.centerY + Math.sin(phaseY) * config.amplitudeY,
  };
}

/**
 * A set of pre-built drift configurations for forest elements.
 * Periods are chosen to be coprime so the scene never appears to
 * loop visually.
 */
export const FOREST_DRIFTS: readonly DriftConfig[] = [
  // Firefly 1 — fast small circle, top right
  { centerX: 0, centerY: 0, amplitudeX: 24, amplitudeY: 18, periodX: 18_000, periodY: 23_000, phaseX: 0.0, phaseY: 1.1 },
  // Firefly 2 — slower, top left
  { centerX: 0, centerY: 0, amplitudeX: 30, amplitudeY: 22, periodX: 26_000, periodY: 31_000, phaseX: 2.3, phaseY: 0.6 },
  // Leaf 1 — very slow, wide
  { centerX: 0, centerY: 0, amplitudeX: 40, amplitudeY: 14, periodX: 41_000, periodY: 53_000, phaseX: 1.4, phaseY: 3.2 },
  // Leaf 2 — opposite direction
  { centerX: 0, centerY: 0, amplitudeX: 36, amplitudeY: 12, periodX: 47_000, periodY: 37_000, phaseX: 4.1, phaseY: 2.0 },
];

/**
 * Wind model — an invisible, slow, varying influence on the scene.
 *
 * Per docs/MOTION-LANGUAGE.md: "The air is moving. Branches bend. Leaves
 * drift. Grasses sway. The wind is invisible; the motion is the wind.
 * Driven by: an invisible wind model with its own slow variation. The
 * wind has gusts and lulls. It is not constant."
 *
 * The wind is a 1D scalar (along the x-axis, say) with a base value,
 * a slow drift, and occasional gusts. Consumers (sway, drift) sample
 * it at their own rate.
 *
 * The wind does not respond to user input. It is its own life.
 */

export type Wind = {
  /** Current wind value, in arbitrary units, typically -1..1. */
  readonly value: number;
  /** Slightly older value, useful for derivative-based motion. */
  readonly trend: number;
};

export class WindModel {
  private currentValue = 0;
  private previousValue = 0;
  private targetValue = 0;
  private nextGustAt = 0;
  private lastTickMs = 0;

  constructor(seed: number = 0) {
    this.state = seed;
    this.nextGustAt = this.randomFutureGust(8000, 22000);
  }

  private state: number;

  /** Sample the current wind. Idempotent within a frame. */
  sample(nowMs: number = performance.now()): Wind {
    if (nowMs === this.lastTickMs) {
      return { value: this.currentValue, trend: this.currentValue - this.previousValue };
    }
    this.lastTickMs = nowMs;

    if (nowMs >= this.nextGustAt) {
      // A new gust: pick a new target, schedule the next.
      this.targetValue = (this.pseudoRandom() - 0.5) * 1.4; // -0.7..0.7
      this.nextGustAt = this.randomFutureGust(nowMs + 12000, nowMs + 28000);
    }

    // Slow drift toward the target.
    const ease = 0.0008; // small per ms; ~1.5s half-life
    this.currentValue += (this.targetValue - this.currentValue) * ease;

    // Tiny noise to keep it from feeling mechanical.
    this.currentValue += (this.pseudoRandom() - 0.5) * 0.004;
    // Clamp.
    if (this.currentValue > 1) this.currentValue = 1;
    if (this.currentValue < -1) this.currentValue = -1;

    this.previousValue = this.currentValue;
    return { value: this.currentValue, trend: this.currentValue - this.previousValue };
  }

  private randomFutureGust(minMs: number, maxMs: number): number {
    const now = performance.now();
    return now + minMs + this.pseudoRandom() * (maxMs - minMs);
  }

  /** Deterministic pseudo-random in [0, 1). Same seed → same sequence. */
  private pseudoRandom(): number {
    // Mulberry32 — small, fast, decent quality
    let t = (this.state += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
}

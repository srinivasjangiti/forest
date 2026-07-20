import { describe, it, expect } from 'vitest';
import { WindModel } from '../src/util/wind.js';
import { breathValue, breathPeriodMs } from '../src/motion/breath.js';
import { driftOffset, FOREST_DRIFTS } from '../src/motion/drift.js';
import { swayRotation } from '../src/motion/sway.js';
import {
  emergeProgress,
  emergeEasing,
  fadeEasing,
  EMERGE_DURATION_MS,
  HOLD_DURATION_MS,
  FADE_DURATION_MS,
} from '../src/motion/emerge.js';

describe('wind model', () => {
  it('produces a value in [-1, 1]', () => {
    const wind = new WindModel(42);
    for (let i = 0; i < 100; i++) {
      const sample = wind.sample(performance.now() + i * 1000);
      expect(sample.value).toBeGreaterThanOrEqual(-1);
      expect(sample.value).toBeLessThanOrEqual(1);
    }
  });

  it('is deterministic for a given seed', () => {
    const a = new WindModel(7);
    const b = new WindModel(7);
    for (let i = 0; i < 20; i++) {
      const ta = performance.now() + i * 1000;
      const tb = performance.now() + i * 1000;
      // Same time → same value (idempotent within a frame)
      const sa = a.sample(ta);
      const sb = b.sample(tb);
      expect(sa.value).toBeCloseTo(sb.value, 5);
    }
  });

  it('is idempotent within a single frame', () => {
    const wind = new WindModel(0);
    const now = performance.now();
    const a = wind.sample(now);
    const b = wind.sample(now);
    expect(a.value).toBe(b.value);
  });
});

describe('breath', () => {
  it('period is faster when attentive', () => {
    expect(breathPeriodMs('attentive')).toBeLessThan(breathPeriodMs('idle'));
  });

  it('returns a value in [0, 1]', () => {
    for (let t = 0; t < 30_000; t += 1000) {
      const v = breathValue(t, 11_000);
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThanOrEqual(1);
    }
  });

  it('is continuous (no jumps)', () => {
    let prev = breathValue(0, 11_000);
    for (let t = 100; t < 30_000; t += 100) {
      const v = breathValue(t, 11_000);
      expect(Math.abs(v - prev)).toBeLessThan(0.05);
      prev = v;
    }
  });
});

describe('drift', () => {
  it('returns offsets within amplitude', () => {
    const cfg = FOREST_DRIFTS[0]!;
    for (let t = 0; t < 60_000; t += 1000) {
      const off = driftOffset(t, cfg);
      expect(Math.abs(off.x - cfg.centerX)).toBeLessThanOrEqual(cfg.amplitudeX);
      expect(Math.abs(off.y - cfg.centerY)).toBeLessThanOrEqual(cfg.amplitudeY);
    }
  });
});

describe('sway', () => {
  it('is zero when the wind is zero', () => {
    const rot = swayRotation({ value: 0, trend: 0 }, { maxRotationDeg: 2 }, 0);
    expect(Math.abs(rot)).toBeLessThan(0.5);
  });

  it('scales with the wind value', () => {
    const rot1 = swayRotation({ value: 0.5, trend: 0 }, { maxRotationDeg: 2 }, 1000);
    const rot2 = swayRotation({ value: -0.5, trend: 0 }, { maxRotationDeg: 2 }, 1000);
    expect(rot1).toBeGreaterThan(0);
    expect(rot2).toBeLessThan(0);
  });
});

describe('emerge phases', () => {
  it('progresses through the four phases', () => {
    const start = 0;
    expect(emergeProgress(start, 0).phase).toBe('emerging');
    expect(emergeProgress(start, EMERGE_DURATION_MS).phase).toBe('holding');
    expect(emergeProgress(start, EMERGE_DURATION_MS + HOLD_DURATION_MS).phase).toBe('fading');
    expect(emergeProgress(start, EMERGE_DURATION_MS + HOLD_DURATION_MS + FADE_DURATION_MS + 1).phase).toBe('idle');
  });

  it('returns progress in [0, 1]', () => {
    for (let t = 0; t < 12_000; t += 100) {
      const { progress } = emergeProgress(0, t);
      expect(progress).toBeGreaterThanOrEqual(0);
      expect(progress).toBeLessThanOrEqual(1);
    }
  });

  it('emerging easing starts at 0 and ends at 1', () => {
    expect(emergeEasing(0)).toBe(0);
    expect(emergeEasing(1)).toBe(1);
  });

  it('fade easing starts at 0 and ends at 1', () => {
    expect(fadeEasing(0)).toBe(0);
    expect(fadeEasing(1)).toBe(1);
  });
});

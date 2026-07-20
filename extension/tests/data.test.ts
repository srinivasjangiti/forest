import { describe, it, expect } from 'vitest';
import {
  PLACEHOLDER_OBSERVATIONS,
  placeholderObservation,
  PLACEHOLDER_INTERACTION_EVENT,
  PLACEHOLDER_RESEARCH_VERSION,
  PLACEHOLDER_METHODOLOGY_VERSION,
} from '../src/data/placeholder.js';
import { PlaceholderCollector } from '../src/collection/collector.js';
import { PlaceholderEstimator } from '../src/estimation/estimator.js';
import { createPipeline } from '../src/pipeline.js';
import type { Companion } from '../src/companion/types.js';

class TestCompanion implements Companion {
  public lastObservation: import('../src/data/types.js').Observation | null = null;
  public attentiveCount = 0;
  public idleCount = 0;
  reveal(o: import('../src/data/types.js').Observation): void {
    this.lastObservation = o;
  }
  setAttentive(): void {
    this.attentiveCount++;
  }
  setIdle(): void {
    this.idleCount++;
  }
}

describe('placeholder data', () => {
  it('exposes three observations, one per confidence tier', () => {
    expect(PLACEHOLDER_OBSERVATIONS).toHaveLength(3);
    const tiers = PLACEHOLDER_OBSERVATIONS.map((o) => o.confidence);
    expect(tiers).toContain('high');
    expect(tiers).toContain('medium');
    expect(tiers).toContain('low');
  });

  it('every observation has a research version and methodology version', () => {
    for (const o of PLACEHOLDER_OBSERVATIONS) {
      expect(o.researchVersion).toBe(PLACEHOLDER_RESEARCH_VERSION);
      expect(o.methodologyVersion).toBe(PLACEHOLDER_METHODOLOGY_VERSION);
    }
  });

  it('every observation has a single-line headline', () => {
    for (const o of PLACEHOLDER_OBSERVATIONS) {
      expect(o.display.headline).toBeTypeOf('string');
      expect(o.display.headline.length).toBeGreaterThan(0);
    }
  });
});

describe('placeholderObservation()', () => {
  it('cycles deterministically with an explicit index', () => {
    const a = placeholderObservation(0);
    const b = placeholderObservation(1);
    const c = placeholderObservation(2);
    const d = placeholderObservation(0);
    expect(a.id).toBe('placeholder-high');
    expect(b.id).toBe('placeholder-medium');
    expect(c.id).toBe('placeholder-low');
    expect(d.id).toBe('placeholder-high');
  });
});

describe('pipeline', () => {
  it('routes a synthetic interaction through to the companion', () => {
    const companion = new TestCompanion();
    const collector = new PlaceholderCollector();
    const estimator = new PlaceholderEstimator();
    const pipeline = createPipeline(collector, estimator, companion);
    pipeline.start();
    pipeline.fireOnce();
    expect(companion.attentiveCount).toBe(1);
    expect(companion.lastObservation).not.toBeNull();
    pipeline.stop();
  });

  it('is idempotent on start/stop', () => {
    const companion = new TestCompanion();
    const collector = new PlaceholderCollector();
    const estimator = new PlaceholderEstimator();
    const pipeline = createPipeline(collector, estimator, companion);
    pipeline.start();
    pipeline.start(); // no-op
    pipeline.stop();
    pipeline.stop(); // no-op
  });

  it('PLACEHOLDER_INTERACTION_EVENT has the canonical shape', () => {
    const e = PLACEHOLDER_INTERACTION_EVENT;
    expect(e.provider).toBeTypeOf('string');
    expect(e.model.value).toBeTypeOf('string');
    expect(typeof e.model.confidence).toBe('string');
    expect(typeof e.inputTokens.value).toBe('number');
    expect(typeof e.outputTokens.value).toBe('number');
  });
});

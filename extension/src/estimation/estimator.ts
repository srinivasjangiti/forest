/**
 * Estimator interface and the M1 placeholder implementation.
 *
 * Per docs/ARCHITECTURE.md §2.3 "Estimation Layer", an estimator is a
 * pure function (InteractionEvent, ResearchDB) → Observation. In M1
 * the placeholder estimator ignores both inputs and returns a cycling
 * placeholder Observation. In M3 it becomes the real engine that
 * reads the research database and produces real estimates.
 *
 * The interface is stable across milestones. The implementation is
 * the only thing that changes.
 */

import type { InteractionEvent, Observation } from '../data/types.js';
import { placeholderObservation } from '../data/placeholder.js';

export type Estimator = {
  /**
   * Estimate observations for a given interaction. Pure function in
   * the sense of "deterministic for a given input" — though the M1
   * placeholder cycles through pre-baked observations.
   */
  estimate(event: InteractionEvent): Observation[];
};

export class PlaceholderEstimator implements Estimator {
  private cycleIndex = 0;

  estimate(_event: InteractionEvent): Observation[] {
    const obs = placeholderObservation(this.cycleIndex);
    this.cycleIndex = (this.cycleIndex + 1) % 3;
    return [obs];
  }
}

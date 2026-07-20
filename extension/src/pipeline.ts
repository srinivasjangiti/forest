/**
 * Pipeline — the production wiring between collector, estimator, and
 * companion. This module is the only place where the layers meet. It
 * is the most important file in the M1 codebase: it is what survives
 * to v1 with the fewest changes.
 *
 * The pipeline:
 *   collector.onInteraction → estimator.estimate → companion.reveal
 *
 * The pipeline is the same in M1, M2, M3. Only the implementations
 * of the collector and the estimator change.
 */

import type { Companion } from './companion/types.js';
import type { Collector } from './collection/collector.js';
import type { Estimator } from './estimation/estimator.js';

export type Pipeline = {
  start(): void;
  stop(): void;
  /** Re-fire a synthetic interaction (used by the M1 debug button). */
  fireOnce(): void;
};

export function createPipeline(
  collector: Collector,
  estimator: Estimator,
  companion: Companion,
): Pipeline {
  let unsubscribe: (() => void) | null = null;

  const handler = (event: import('./data/types.js').InteractionEvent) => {
    companion.setAttentive();
    const observations = estimator.estimate(event);
    if (observations.length > 0) {
      // M1: only the first observation is revealed. v1 may reveal multiple.
      companion.reveal(observations[0]!);
    }
  };

  return {
    start() {
      if (unsubscribe) return;
      unsubscribe = collector.onInteraction(handler);
      collector.start();
    },
    stop() {
      if (unsubscribe) {
        unsubscribe();
        unsubscribe = null;
      }
      collector.stop();
    },
    fireOnce() {
      if ('fireNow' in collector && typeof (collector as { fireNow?: () => void }).fireNow === 'function') {
        (collector as { fireNow: () => void }).fireNow();
      }
    },
  };
}

/**
 * Content script — the entry point that runs on every page matching
 * the manifest's `matches` patterns. In M1, it injects the companion
 * into the page, wires the pipeline, and (temporarily) listens for
 * the Ctrl/Cmd+Shift+F debug shortcut.
 *
 * Lifecycle:
 *   1. Wait for document_idle (manifest)
 *   2. Define <forest-companion> custom element
 *   3. Create the companion element and append to the page
 *   4. Create the pipeline (collector → estimator → companion)
 *   5. Start the pipeline
 *
 * On unload (page navigation), the pipeline stops and the companion
 * is removed by the browser.
 */

import { defineForestCompanion, ForestCompanion, FOREST_COMPANION_TAG } from '../companion/forest-companion.js';
import { PlaceholderCollector } from '../collection/collector.js';
import { PlaceholderEstimator } from '../estimation/estimator.js';
import { createPipeline } from '../pipeline.js';
import type { Companion } from '../companion/types.js';

function injectCompanion(): ForestCompanion | null {
  // Idempotency: if a companion is already on the page, don't add another.
  const existing = document.querySelector<ForestCompanion>(FOREST_COMPANION_TAG);
  if (existing) return existing;

  const el = document.createElement(FOREST_COMPANION_TAG) as ForestCompanion;
  el.setAttribute('aria-label', 'Forest — a quiet companion that reveals the hidden side of AI');
  el.setAttribute('role', 'region');
  el.tabIndex = 0;
  document.documentElement.appendChild(el);
  return el;
}

function bootstrap(): void {
  // Guard: avoid running in iframes (the manifest sets all_frames: false,
  // but be defensive).
  if (window !== window.top) return;

  defineForestCompanion();
  const companionEl = injectCompanion();
  if (!companionEl) return;

  // The companion DOM element satisfies the Companion interface.
  const companion: Companion = {
    reveal: (o) => companionEl.reveal(o),
    setAttentive: () => companionEl.setAttentive(),
    setIdle: () => companionEl.setIdle(),
  };

  const collector = new PlaceholderCollector();
  const estimator = new PlaceholderEstimator();
  const pipeline = createPipeline(collector, estimator, companion);
  pipeline.start();

  // Expose a tiny debug handle for the M1 verification flow.
  // Removed in M2.
  (window as unknown as { __forest?: { fire: () => void; pipeline: unknown } }).__forest = {
    fire: () => pipeline.fireOnce(),
    pipeline,
  };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}

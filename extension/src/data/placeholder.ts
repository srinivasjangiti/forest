/**
 * Placeholder data for Milestone 1 (Companion MVP).
 *
 * The user-facing experience is fully real. The data is the only fake
 * thing. When the real collector lands in M2 and the real estimator
 * lands in M3, this module is replaced — and only this module. The
 * companion, the motion, the theme, the content script, the build
 * pipeline, the tests: all of it survives.
 *
 * Three placeholder observations, one per confidence tier. The
 * companion will cycle through them (or pick based on a debug
 * keyboard shortcut) so we can validate every branch of the
 * confidence-signaling behavior.
 */

import type { Observation } from './types.js';

export const PLACEHOLDER_RESEARCH_VERSION = '2026.07.20-0.1.0';
export const PLACEHOLDER_METHODOLOGY_VERSION = '0.1.0';

const baseEvent = {
  id: 'placeholder-event',
  timestamp: new Date().toISOString(),
  provider: 'openai' as const,
  model: { value: 'gpt-4o', confidence: 'high' as const },
  inputTokens: { value: 500, confidence: 'high' as const },
  outputTokens: { value: 800, confidence: 'high' as const },
  modalities: { text: true, image: false, audio: false, video: false },
  reasoningMode: false,
  cacheStatus: 'miss' as const,
};

export const PLACEHOLDER_OBSERVATIONS: Observation[] = [
  {
    id: 'placeholder-high',
    dimension: 'environmental',
    kind: 'energy_estimate',
    value: { low: 0.0003, central: 0.0006, high: 0.0012, unit: 'kWh' },
    confidence: 'high',
    methodologyVersion: PLACEHOLDER_METHODOLOGY_VERSION,
    citations: ['placeholder:gpt-4o-h100-medium'],
    display: {
      headline: 'Estimated impact: enough energy to power an LED bulb for about 18 minutes.',
      detail: 'Estimated energy use for this response, based on the GPT-4o model running on typical AI hardware. This is a rough range, not a measurement.',
    },
    researchVersion: PLACEHOLDER_RESEARCH_VERSION,
  },
  {
    id: 'placeholder-medium',
    dimension: 'environmental',
    kind: 'energy_estimate',
    value: { low: 0.0005, central: 0.0015, high: 0.004, unit: 'kWh' },
    confidence: 'medium',
    methodologyVersion: PLACEHOLDER_METHODOLOGY_VERSION,
    citations: ['placeholder:claude-3-5-sonnet-h100-medium'],
    display: {
      headline: 'Estimated impact: roughly between a smartphone charge and a few hours of LED light.',
      detail: 'A wider range than usual — confidence is medium. The actual figure depends on the hardware and data center that handled the request, which we cannot know directly from the browser.',
    },
    researchVersion: PLACEHOLDER_RESEARCH_VERSION,
  },
  {
    id: 'placeholder-low',
    dimension: 'environmental',
    kind: 'energy_estimate',
    value: { low: 0.001, central: 0.003, high: 0.01, unit: 'kWh' },
    confidence: 'low',
    methodologyVersion: PLACEHOLDER_METHODOLOGY_VERSION,
    citations: ['placeholder:unknown-model'],
    display: {
      headline: 'Estimated impact: somewhere between a small and a moderate amount of energy. We don\u2019t have good data for this model yet.',
      detail: 'We\u2019re still researching the energy profile of this model. The range shown is wide on purpose. As our research improves, this estimate will get tighter.',
    },
    researchVersion: PLACEHOLDER_RESEARCH_VERSION,
  },
];

/**
 * Pick a placeholder observation. In M1, this is the "data layer".
 * In M2, the collector calls the real detection. In M3, the estimator
 * calls the real research DB. This function is the only thing that
 * changes.
 */
export function placeholderObservation(index?: number): Observation {
  const i = index ?? Math.floor(Math.random() * PLACEHOLDER_OBSERVATIONS.length);
  return PLACEHOLDER_OBSERVATIONS[i % PLACEHOLDER_OBSERVATIONS.length]!;
}

export { baseEvent as PLACEHOLDER_INTERACTION_EVENT };

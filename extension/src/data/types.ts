/**
 * Core types for the Forest data pipeline.
 *
 * The pipeline is:
 *   Surface → Collector → InteractionEvent → Estimator → Observation → Companion
 *
 * These types are the contract between layers. They are stable. They are
 * not "placeholder types" — they are the types Forest will use in v1,
 * v2, and beyond. The implementations in M1, M2, and M3 change; the
 * types do not.
 *
 * See docs/RESEARCH-METHODOLOGY.md and docs/ARCHITECTURE.md for the
 * design rationale.
 */

// ─────────────────────────────────────────────────────────────────────────────
// Provider / Model / Region identifiers
// ─────────────────────────────────────────────────────────────────────────────

export type ProviderSlug =
  | 'openai'
  | 'anthropic'
  | 'google'
  | 'unknown';

export type ModelSlug = string; // open-ended: 'gpt-4o', 'claude-3-5-sonnet', ...

export type ConfidenceTier = 'high' | 'medium' | 'low' | 'unknown';

export type EcosystemSlug = 'forest'; // v1 only; architecture supports more

export type DimensionSlug = 'environmental' | 'cost' | 'latency' | 'context' | 'compute' | 'privacy' | 'capability' | 'transparency';

// ─────────────────────────────────────────────────────────────────────────────
// InteractionEvent — produced by collectors, consumed by estimators
// ─────────────────────────────────────────────────────────────────────────────

export type Modalities = {
  text: boolean;
  image: boolean;
  audio: boolean;
  video: boolean;
};

export type ConfidentValue<T> = {
  value: T;
  confidence: ConfidenceTier;
};

export type InteractionEvent = {
  id: string;
  timestamp: string; // ISO 8601
  provider: ProviderSlug;
  model: ConfidentValue<ModelSlug>;
  inputTokens: ConfidentValue<number>;
  outputTokens: ConfidentValue<number>;
  modalities: Modalities;
  reasoningMode: boolean;
  cacheStatus: 'hit' | 'miss' | 'unknown';
  // Surface-specific metadata. Not part of the canonical contract.
  surfaceMetadata?: Record<string, unknown>;
};

// ─────────────────────────────────────────────────────────────────────────────
// Range — every value Forest estimates is a range, never a point.
// See docs/RESEARCH-METHODOLOGY.md §6.5 "Range output".
// ─────────────────────────────────────────────────────────────────────────────

export type Range = {
  low: number;
  central: number;
  high: number;
  unit: string;
};

// ─────────────────────────────────────────────────────────────────────────────
// Observation — produced by estimators, consumed by the companion
// ─────────────────────────────────────────────────────────────────────────────

export type Observation = {
  id: string;
  dimension: DimensionSlug;
  kind: string; // e.g., 'energy_estimate', 'co2_estimate', 'water_estimate'
  value: Range;
  confidence: ConfidenceTier;
  methodologyVersion: string;
  citations: string[];
  display: {
    headline: string; // the single line the companion reveals
    detail?: string; // longer explanation, available on click
    comparison?: string; // optional everyday comparison
  };
  // Provenance
  researchVersion: string; // which research DB version produced this
  // Optional linked observation (e.g., energy + co2 + water come from one interaction)
  relatedTo?: string;
};

// ─────────────────────────────────────────────────────────────────────────────
// Theme state — derived from time-of-day and ecosystem
// ─────────────────────────────────────────────────────────────────────────────

export type TimeOfDay = 'dawn' | 'day' | 'dusk' | 'night';

export type PaletteEntry = {
  // CSS custom property name → value
  [property: string]: string;
};

// ─────────────────────────────────────────────────────────────────────────────
// Companion state — what the forest is doing right now
// ─────────────────────────────────────────────────────────────────────────────

export type CompanionMode =
  | 'idle' // at rest
  | 'attentive' // AI activity detected, breath slightly faster
  | 'revealing'; // a line is on screen

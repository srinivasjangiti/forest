# Forest Research Database Changelog

All notable changes to the Forest research database are recorded here. The database follows the versioning scheme `YYYY.MM.DD-X.Y.Z`. Versions are immutable once published.

The format is loosely based on [Keep a Changelog](https://keepachangelog.com/), adapted for a research dataset.

---

## [2026.07.20-0.1.0] — 2026-07-20

### First public release

This is the inaugural release of the Forest research database. It is intentionally narrow in scope — three providers, ~10 models, three hardware families — and intentionally rich in metadata. Every record carries the full set of base fields (confidence, sources, assumptions, known unknowns, regional considerations, notes, future improvements, editorial history).

### Added

**Providers (3):**
- OpenAI
- Anthropic
- Google DeepMind

**Models (~10):**
- OpenAI: GPT-4o, GPT-4 Turbo, o1-preview, o1-mini, o3-mini
- Anthropic: Claude 3.5 Sonnet, Claude 3 Opus, Claude 3.5 Haiku
- Google: Gemini 1.5 Pro, Gemini 2.0 Flash

**Hardware (3):**
- H100 (NVIDIA)
- A100 (NVIDIA)
- TPU v5p (Google)

**Regions (4):**
- US-East
- US-West
- EU-West
- Asia-Pacific

**Estimation coefficients:**
- Energy per input token (Wh/token) — low, central, high
- Energy per output token (Wh/token) — low, central, high
- Water per token (L/token) — low, central, high, conditional on cooling type
- CO2 per token (g/token) — conditional on region

For each combination of `(model, hardware, request_size_class)`.

### Methodology

- All estimates are **inference-time only**. Training, embodied costs, and downstream effects are out of scope for v0.1.0.
- All estimates are **ranges**, never points. Confidence is explicit.
- Token counts in v0.1.0 are estimated from text length (heuristic); direct token counts from API responses are deferred to a future version.

### Known limitations (recorded in record `notes` and `known_unknowns`)

- OpenAI has not publicly disclosed PUE, energy mix, or water use. Most provider-level data is inferred from public statements, third-party reporting, and hardware-level reasoning. Confidence is `low` for several OpenAI fields.
- Anthropic's public sustainability disclosures are recent and partial. Confidence is `medium` for several fields.
- Google has the most public infrastructure data (PUE, water, regional renewable %), but inference region for a specific Gemini call is not externally observable. Confidence is `medium`.
- No third-party audited data exists for any provider's claim. All sustainability commitments are recorded as `claims`, not `facts`.
- Reasoning-mode (extended thinking) estimates are flagged as high uncertainty. The data is sparse.
- Embodied carbon and water for hardware are estimates from a small body of research. The methodology notes this in the coefficient `notes`.
- Time-of-day carbon intensity is not in v0.1.0. v1.1 may integrate the Electricity Maps API or similar.
- Cache-hit detection is not in v0.1.0. The methodology notes this is a structural floor on accuracy.

### Schema

- `schema/v0.1.0.schema.json` published alongside the dataset.
- Records are validated against the schema on every release.

### Editorial

- All records edited by the founding team.
- No community contributions accepted in v0.1.0. v0.2.0 (v1.1 of the product) will open the contribution process.

### License

- Data: CC-BY-SA 4.0
- Schema and code: MIT

---

## Unreleased

The following are on the roadmap for upcoming versions. None are committed dates.

### Planned for v0.2.0 (research v0.2.0, product v1.1)

- Additional providers: xAI, Perplexity, Mistral, Meta, Cohere
- Additional models: Grok-2, Grok-3, Sonar, Llama 3.x, Mixtral, Command R+
- Reasoning-mode-specific coefficients (o1, o3 extended thinking)
- Multi-modal coefficients (image, audio, video input)
- Improved hardware model (utilization by request size)

### Planned for v0.3.0 (research v0.3.0, product v1.2)

- Time-of-day carbon intensity (Electricity Maps API integration)
- Embodied carbon and water coefficients (where research supports)
- Caching-awareness heuristics (where inferable)

### Open questions for the editorial group

- How do we handle providers that publish sustainability reports but no per-model data?
- How do we handle open-weight models where inference can run on any hardware?
- How do we handle API aggregators (AWS Bedrock, Azure OpenAI) where the underlying infrastructure is mixed?
- How do we model local inference (Ollama, LM Studio) where the "data center" is the user's laptop?

These questions will be addressed in upcoming methodology documents and dataset versions.

---

[2026.07.20-0.1.0]: ../datasets/v0.1.0.json

# Forest Research Methodology

> How Forest turns AI activity into honest, reproducible, evolving estimates.

**The research is the foundation. The experience is the product.** This document describes the foundation. The product is described in `PRODUCT.md`; the companion is described in `COMPANION-DESIGN.md`; the engineering is described in `ARCHITECTURE.md`. All four documents are interdependent — design, research, and engineering are three equal pillars, and Forest succeeds only when all three evolve together.

The research methodology is not the reason people come to Forest. People come because Forest makes AI understandable. The research is what makes that understanding trustworthy. It is a foundation, not a showcase.

---

## 1. Design Principles

These are non-negotiable. Every choice in this document must defend itself against them.

- **Humility over authority.** Forest does not perform certainty. When we don't know, we say so. When confidence is low, we show it. When sources disagree, we acknowledge the disagreement. The goal is not to look authoritative; the goal is to be trustworthy. A humble answer is the only answer Forest can credibly give.
- **Transparency over precision.** Every assumption is documented. Every source is cited. Every estimate is reproducible.
- **Honesty over impressive numbers.** When we don't know, we say we don't know. Confidence is always explicit.
- **Living knowledge over static constants.** Research evolves. The database evolves with it. Today's estimate is tomorrow's revision. The research is a living knowledge base, not a lookup table.
- **Reproducibility over secrecy.** Given a research version and an interaction, anyone can produce the same estimate. The data is public. The methodology is public. The reasoning is public.
- **Provider-aware over one-size-fits-all.** OpenAI is not Anthropic. Anthropic is not Gemini. Each system gets its own profile, its own confidence, its own citation set.
- **Range over point.** Estimates are *ranges* with explicit low / central / high values. Never a single false-precise number.
- **Research and software evolve independently.** A new research version improves every estimate without a code release. The methodology is a separate product that happens to work with the extension.

---

## 2. What the Research Database Is

The research database is a **versioned, immutable, publicly published artifact** — and a **living knowledge base**, not a lookup table. Every record carries not just numbers but the reasoning, sources, assumptions, known unknowns, and editorial history behind those numbers. The database is the place where Forest *knows why it believes what it believes*.

It is the durable asset of Forest. The browser extension is one consumer of it; researchers, journalists, sustainability teams, and other tools can be others. The methodology evolves independently of the software: a new research version can be published and immediately improve every estimate in the field, with no extension update required.

### 2.1 Scope: Inference-time impact only (v1)

The v1 database covers **inference-time environmental impact only**. This is the most observable, most relevant, and most defensible scope.

- ✅ Energy consumed during inference
- ✅ Operational water use (cooling) where applicable
- ✅ Embodied emissions and water (hardware manufacturing, data center construction) — where research supports it, with explicit caveat
- ❌ Training cost (amortized, disclosed separately if at all)
- ❌ Model development cost (researcher time, salaries)
- ❌ Downstream effects (how the AI is used in the world)

Training and embodied costs may become additional dimensions in later versions, with their own methodology sections.

---

## 3. Structure of the Research Database

The database is a collection of typed records. Each record is not just a row of numbers — it is a *page of knowledge* with a confidence, sources, assumptions, known unknowns, and editorial history. A reader of the database should be able to answer not only *"what does Forest believe?"* but also *"why does Forest believe it?"* and *"what would change Forest's mind?"*

All records are versioned together as a single release. Within a release, every record carries the following base fields:

- `id` — stable identifier
- `kind` — `provider` | `model` | `hardware` | `region` | `coefficient`
- `summary` — one-paragraph plain-language description
- `confidence` — overall confidence in the record: `high` | `medium` | `low` | `unknown`
- `sources` — array of citation objects (see §4)
- `last_reviewed` — date of last editorial review
- `last_updated` — date of last substantive change
- `assumptions` — explicit list of assumptions made
- `known_unknowns` — explicit list of what we don't know
- `regional_considerations` — anything that varies by region
- `methodology_version` — methodology version this record conforms to
- `notes` — free-form editorial notes, including disagreements, debates, and context
- `future_improvements` — what we'd want to add with more research or better data

This base is common to every record. The following sections describe the per-kind extensions.

### 3.1 Provider Records

For each AI provider (OpenAI, Anthropic, Google DeepMind, xAI, Perplexity, Meta, Mistral, Cohere, etc.):

- **Inference regions** — where their compute physically lives (e.g., `us-east-1`, `eu-west-1`, multiple regions), with the ability to update per region
- **Data center PUE** (Power Usage Effectiveness) per region — with citation
- **Grid energy mix per region** — with citation; renewable %, fossil fuel breakdown
- **Water source and WUE** (Water Usage Effectiveness) per region — where disclosed
- **Cooling type** per region — air-cooled, water-cooled, hybrid; where disclosed
- **Published sustainability commitments** — net-zero pledges, dates, scope, *as a claim not a fact*
- **Inference infrastructure** — where known: GPU/TPU types, generation, approximate scale
- **Public disclosures** — list of sustainability reports, blog posts, filings; with retrieval date
- **Audit history** — any third-party audits; with auditor, date, and scope

### 3.2 Model Records

For each model (GPT-4o, o1, o3-mini, Claude 3.5 Sonnet, Claude 3 Opus, Gemini 1.5 Pro, Gemini 2.0 Flash, Grok-2, etc.):

- **Model class** — small / medium / large / reasoning / multimodal-specialized
- **Architecture family** — transformer, MoE, hybrid, SSM
- **Total parameters** — where disclosed
- **Active parameters per token** — where known (critical for MoE)
- **Known efficiency characteristics** — context window cost, batching behavior, prefill vs. decode ratio
- **Reasoning mode** — if applicable; extended thinking changes the cost profile substantially
- **Multi-modal capability** — image, audio, video input; affects cost profile
- **Release date and deprecation status**
- **Provider source** — which provider record owns this model (for cross-referencing)
- **Detection signals** — strings/selectors/patterns used by collectors to identify this model on each surface (browser UI, API responses, etc.); the collector layer consumes this, but the source of truth lives here

### 3.3 Hardware Records

For each accelerator family (H100, A100, TPU v5p, MI300X, T4, etc.):

- **TDP and idle power**
- **Inference throughput** — tokens/sec at typical batch sizes (1, 8, 32)
- **Memory bandwidth and capacity**
- **Known utilization characteristics** — typical inference utilization, not peak
- **Manufacturing embodied carbon** — where research provides
- **Manufacturing embodied water** — where research provides
- **Vendor and generation** — for cross-referencing with provider disclosures

### 3.4 Estimation Coefficients

For each combination of `(model, hardware, batching, request_size_class)`:

- **Energy per input token** (Wh/token) — `low`, `central`, `high`
- **Energy per output token** (Wh/token) — `low`, `central`, `high` (often different from input)
- **Water per token** (L/token) — `low`, `central`, `high`, conditional on cooling type
- **CO2 per token** (g/token) — conditional on region and time-of-day carbon intensity
- **Derivation method** — `measured` | `derived` | `inferred` — explicitly chosen
- **Source citations and confidence tier** for every coefficient
- **Sensitivity** — which input changes the result the most; useful for prioritizing future research

### 3.5 Region Records

For each known inference region:

- **Average grid carbon intensity** (gCO2/kWh) — with citation date
- **Time-of-day carbon intensity profile** — for v1 we use averages; v1.1+ may integrate live data
- **Water stress index** — where applicable, from public datasets (WRI Aqueduct)
- **PUE and WUE assumptions** — regional defaults when provider data is missing

### 3.6 Editorial History

Every record carries an `editorial_history` array — an append-only log of every change, with date, editor, change type, and reason. This is the auditable record of how the database has evolved. The methodology page renders this for any record the user inspects.

---

## 4. Citation System

Every datum in the database carries:

- **Source** — paper, blog post, sustainability report, press release, hardware spec sheet, government dataset
- **URL** — canonical, persistent where possible (DOI preferred)
- **Publication date**
- **Retrieval date**
- **Snippet or excerpt** — the actual sentence or table cell the number came from, so a reader can verify
- **Confidence tier** — `high` / `medium` / `low` / `unknown`
- **Caveats** — e.g., "disclosed in marketing material, not independently verified" or "estimated from hardware specs, no direct measurement"

When a provider says "we are net-zero by 2030," the database records that *as a claim*, not as a fact. The confidence tier is `low` until third-party audited. The `notes` field captures the editorial framing: *"Provider claim, not measured outcome. Audited progress reports would raise confidence."*

When multiple sources disagree, the database records all of them with their confidence tiers and the editorial reasoning for the chosen `central` value. The `notes` field is the place where disagreement lives, not buried in a coefficient. The user should be able to see it.

---

## 5. Versioning

The research database is **immutable per version**. Each version:

- Has a semantic version number (e.g., `2026.07.20-0.1.0`)
- Is published as a signed JSON file
- Has a changelog entry describing what changed and why
- Has a permanent URL (GitHub Release, optional DOI via Zenodo)
- Is reproducible — given the prior version and the changelog, you can reconstruct the new version

The browser extension ships with a current research version and updates as the user updates the extension. **No runtime network calls.** The methodology version is displayed in the companion UI on every observation.

### 5.1 Cadence

- **Major version** (e.g., 1.0.0) — when methodology changes substantively
- **Minor version** (e.g., 0.2.0) — when new providers or models are added
- **Patch version** (e.g., 0.1.1) — when individual data points are corrected or updated

Target cadence: minor versions monthly, patch versions as needed. Major versions tied to methodology changes with explicit user communication.

---

## 6. The Estimation Process

When Forest observes an interaction, it produces an estimate through this pipeline:

### 6.1 Step 1 — Interaction normalization

The collector produces a normalized `InteractionEvent`:

```
{
  id: string (uuid),
  timestamp: ISO 8601,
  provider: string (e.g., "openai", "anthropic", "google"),
  model: { value: string, confidence: "high"|"medium"|"low"|"unknown" },
  input_tokens: { value: int, confidence: "high"|"medium"|"low"|"unknown" },
  output_tokens: { value: int, confidence: "high"|"medium"|"low"|"unknown" },
  modalities: { text: bool, image: bool, audio: bool },
  reasoning_mode: bool,
  cache_status: "hit"|"miss"|"unknown",
  surface_metadata: object (surface-specific, non-canonical)
}
```

### 6.2 Step 2 — Lookup

The estimation engine looks up the relevant provider, model, hardware, and region records in the research database.

### 6.3 Step 3 — Calculation

Energy, water, and CO2 are calculated using the estimation coefficients for that combination, with the actual interaction characteristics as inputs:

```
energy_wh = (input_tokens * energy_per_input_token) + (output_tokens * energy_per_output_token)
water_l   = energy_wh * water_use_effectiveness
co2_g     = energy_wh * grid_carbon_intensity
```

Each of `energy_per_input_token`, `energy_per_output_token`, `water_use_effectiveness`, `grid_carbon_intensity` is itself a range (`low` / `central` / `high`).

### 6.4 Step 4 — Confidence composition

The final confidence is the composition of:
- Provider record confidence
- Model record confidence
- Hardware record confidence
- Region record confidence
- Interaction detection confidence (model ID, token counts)

Composed via "weakest link" — the lowest confidence in the chain determines the overall confidence tier.

### 6.5 Step 5 — Range output

The output is a **range**, never a point:
- `low` — optimistic case (best hardware, renewable-heavy region, high utilization efficiency, batching)
- `central` — most likely case
- `high` — pessimistic case (older hardware, fossil-heavy region, low utilization)
- `confidence` — the composed tier

### 6.6 Step 6 — Presentation

The companion UI receives this range with confidence and presents it with an explicit *"this is an estimate, here's the methodology"* affordance. Every number is clickable; every click reveals the underlying assumption, the source, and the methodology version.

---

## 7. Confidence Tiers

Each estimate carries a confidence tier:

- **`high`** — direct provider disclosure (audited), third-party measurement, or well-established research consensus with multiple corroborating sources
- **`medium`** — provider disclosure (not independently audited), or multiple consistent academic sources
- **`low`** — inferred from hardware specs and reasonable assumptions, or single source
- **`unknown`** — flagged as such; the UI should not display estimates for unknown configurations

Examples:

- A high-confidence GPT-4o estimate: `"0.0003–0.001 kWh per response, high confidence"`
- A medium-confidence Claude estimate: `"0.0005–0.002 kWh per response, medium confidence"`
- A low-confidence custom model: `"0.001–0.01 kWh per response, low confidence"` — shown with a visible "estimate" marker
- An unknown model: not shown; the companion shows the platform but not the impact, with a "we're still researching this model" message

The user is never misled about precision. The UI is honest about the boundaries of knowledge.

---

## 8. What the Estimate Does Not Capture

These limitations are stated explicitly in the UI and the methodology page. They are not hidden.

- **The actual data center that handled the request.** Forest cannot know this from a browser. Estimates use the *likely* region based on the user's location and the provider's known regions.
- **The actual hardware used.** Forest uses the *likely* hardware based on the model and public information. Many providers abstract this away.
- **Time-of-day carbon intensity** (v1). v1 uses average regional intensity. v1.1+ may integrate live grid data via the Electricity Maps API or similar.
- **Cache hits.** If a provider caches responses, the real cost is much lower. Forest has no visibility into this. This is a structural floor on accuracy that cannot be removed from the browser.
- **Provider efficiency improvements between research updates.** A provider may switch to more efficient hardware, change data center, or improve inference algorithms. The methodology version on each estimate tells the user when the research was current.
- **The full life-cycle impact.** Training, model development, downstream effects are out of scope for v1.

---

## 9. v1 Scope (Concrete)

### v1.0 — Environmental Dimension (shipped)

- **3 providers:** OpenAI, Anthropic, Google DeepMind
- **~10 models:** current generation (GPT-4o, GPT-4 Turbo, o1-preview, o1-mini, o3-mini, Claude 3.5 Sonnet, Claude 3 Opus, Claude 3.5 Haiku, Gemini 1.5 Pro, Gemini 2.0 Flash)
- **2–3 hardware families:** H100, A100, TPU v5p
- **1 estimation methodology:** inference-time only
- **Public methodology page:** full transparency
- **Public research database:** v0.1.0, GitHub-hosted, signed
- **Changelog:** versioned changes
- **Methodology version display:** in every observation

### v1.1+ — Incremental expansion

- Additional providers (xAI, Perplexity, Mistral, Meta, Cohere, AWS Bedrock, Azure OpenAI)
- Reasoning-mode-specific estimates (o1, o3 extended thinking)
- Multi-modal-specific estimates (image, audio, video)
- Time-of-day carbon intensity (where API available)
- More sophisticated caching awareness (where inferable from response patterns)
- Embodied carbon and water (where research supports)

### v2.0+ — Future dimensions (each with its own methodology section)

- **Cost Dimension** (estimated API cost)
- **Performance Dimension** (latency, time-to-first-token)
- **Compute Dimension** (FLOPs, hardware utilization proxy)
- **Privacy Dimension** (data residency, training data inclusion, cloud vs. local)
- **Capability Dimension** (model benchmarks, best-use cases)
- **Transparency Dimension** (provider disclosure score, audit history)

The terminology is intentional: these are *dimensions of the same interaction*, not separate products. The companion reveals whichever dimensions are enabled. The architecture is described in `ARCHITECTURE.md`.
- Capability Dimension (model benchmarks, best-use cases)
- Latency Dimension (response time)
- Context Dimension (window usage over a session)
- Privacy Dimension (data residency, training data inclusion, cloud vs. local)
- Trends Dimension (your usage over time)

Each new dimension follows the same research methodology pattern: versioned, citable, with explicit confidence.

---

## 10. Governance

The research database is a public artifact. Governance questions:

- **License:** CC-BY-SA 4.0 for the data, MIT for the code that processes it. Community may want different — this is a default, not a decision.
- **Contribution:** Open pull requests to the GitHub repository. An editorial group reviews changes.
- **Disputes:** When sources disagree, the database records the disagreement explicitly with both values and sources. The estimation engine uses the central tendency, but the UI can show "estimates vary by source" where useful.
- **Funding:** Research requires maintenance. The funding model is an open decision (see `ARCHITECTURE.md`).

### 10.1 Editorial group (v1)

For v1, editorial ownership stays with the founding team. Every record carries the editor's identity. Every change goes through a review process with proper citations. Nothing enters the database without:

1. A source
2. A confidence assessment
3. A clear statement of what's known and what isn't
4. At least one other pair of eyes on the change

### 10.2 Community contributions (v1.1+)

After v1 ships, Forest will accept community contributions through a transparent review process similar to open-source software. The review criteria will be public. The change log will record who proposed, who reviewed, and what changed. Nothing enters the database without review and proper citations. This is non-negotiable — the database's credibility is its durability.

---

## 11. How the Methodology Evolves

When new research is published:
1. A new research version is proposed (PR to the database repo)
2. The change is reviewed (peer review by the editorial group)
3. The new version is published with a changelog
4. Extensions update on their normal release cycle
5. Old versions remain accessible for reproducibility
6. The methodology page is updated with a "what changed" note

When a provider publishes a sustainability update:
1. The relevant records are updated
2. The change is cited and dated
3. The new version is published

When a new model is released:
1. A new model record is created
2. Estimation coefficients are derived from hardware and architecture
3. The record is added to the next research version
4. The methodology page notes the new model

This is a **living system**. Forest's accuracy improves as research improves. The user always sees the methodology version their estimate is based on, and can compare estimates across versions.

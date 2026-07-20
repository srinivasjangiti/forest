# Forest Product Architecture

> The engineering architecture behind the Forest browser extension.

**The three pillars.** Forest succeeds only if design, research, and engineering evolve together. This document describes the engineering pillar. The research pillar is described in `RESEARCH-METHODOLOGY.md`. The design pillar is described in `COMPANION-DESIGN.md` (the companion) and `PRODUCT.md` (the user experience). All four documents are interdependent. A brilliant estimation engine with a forgettable experience won't stand out, and a beautiful companion without trustworthy research won't earn users' confidence. The product lives at the intersection of all three.

The product is the **browser extension**. That is what we ship first. That is what users see. The architecture is shaped so the extension works well, the methodology is sound, the companion feels right, and the codebase is clean enough to evolve as Forest grows. If Forest ever grows beyond the extension — into a desktop companion, an IDE integration, an API, an enterprise tier — the architecture can support that growth. But those are possibilities held in the design, not promises made to the user. The user only sees the extension.

---

## 1. Design Principles

- **Three pillars, equal weight.** Design, research, and engineering evolve together. No pillar ships ahead of the others.
- **Extension-first, ship-one-thing-at-a-time.** The browser extension is the product. The architecture supports future evolution, but each release ships one thing well. Architecture is open to growth; releases are disciplined.
- **Dimension-based, not feature-based.** The system is a set of pluggable dimensions that reveal different aspects of the same interaction. Adding a dimension is a pure function, not a feature flag. The companion doesn't "switch lenses" — it reveals more of what was always there.
- **One forest. Never multiple widgets.** No dashboards, no floating cards, no sidebars, no statistics windows, no overlays fighting for attention. Every capability emerges from the same living companion. This is a hard rule, not a preference.
- **Local-first by default.** No network calls during normal use. The research database ships with the extension and updates through the extension update mechanism.
- **Open research, open code.** The data is open. The code is open. The *brand* and the *companion design system* are the durable product.
- **Surface-agnostic core (in case of growth).** The collection, estimation, and presentation layers are independent of the surface so that if Forest ever grows beyond the extension, the same architecture applies. But the user only sees the extension today.
- **Reproducible estimates.** Given a research version, an interaction, and a dimension, anyone can produce the same observation. The system is deterministic and auditable.
- **Research and software evolve independently.** A new research version improves every estimate without a code release. The methodology is a separate product that happens to work with the extension.

---

## 2. The Platform Layers

Forest is built in six layers. Each layer can be developed and tested independently.

```
┌─────────────────────────────────────────────────────────────┐
│  1. Surface Layer   — where Forest lives                   │
│     (browser extension, API proxy, IDE, local, enterprise)  │
└─────────────────────────────────────────────────────────────┘
                          ↓ emits InteractionEvent
┌─────────────────────────────────────────────────────────────┐
│  2. Collection Layer — surface-specific observers          │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│  3. Estimation Layer — pluggable dimensions (pure functions)│
└─────────────────────────────────────────────────────────────┘
                          ↓ emits Observation
┌─────────────────────────────────────────────────────────────┐
│  4. Data Layer       — research DB + local state            │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│  5. Presentation Layer — the companion UI                   │
└─────────────────────────────────────────────────────────────┘
                          ↑ cited from
┌─────────────────────────────────────────────────────────────┐
│  6. Methodology Layer — public, shared, versioned          │
└─────────────────────────────────────────────────────────────┘
```

### 2.1 Layer 1 — Surface Layer

Where Forest lives. Each surface is a separate product, but they all share the same internal architecture.

| Surface | Version | Integration Model | Ground Truth? |
|---------|---------|-------------------|---------------|
| Browser extension (Chrome) | v1.0 | DOM observation, MutationObserver | No |
| Browser extension (Firefox) | v1.1 | Same as Chrome | No |
| API proxy (self-hosted or managed) | v2.0 | Direct request inspection | **Yes** |
| Local model observer (Ollama, LM Studio, Jan) | v2.1 | Process inspection, log parsing | Partial |
| IDE plugin (VS Code, Cursor) | v2.2 | Extension API, document observation | No |
| Enterprise dashboard | v3.0 | Aggregation over Forest instances | Aggregated |

**Why API proxy is the v2 product:** It is the only surface that sees *ground truth* — actual model, actual tokens, actual latency. It also opens up enterprise use cases (companies can route all AI traffic through a Forest proxy for sustainability reporting). It can be self-hosted, which keeps the privacy story intact.

### 2.2 Layer 2 — Collection Layer

Surface-specific collectors that observe AI activity and emit normalized `InteractionEvent`s. The collector is the only surface-aware component in the system.

**InteractionEvent schema (canonical):**

```
{
  id: string (uuid),
  timestamp: ISO 8601,
  provider: string,                     // "openai", "anthropic", "google", ...
  model: {
    value: string,                       // "gpt-4o", "claude-3.5-sonnet", ...
    confidence: "high"|"medium"|"low"|"unknown"
  },
  input_tokens: {
    value: int,
    confidence: "high"|"medium"|"low"|"unknown"
  },
  output_tokens: {
    value: int,
    confidence: "high"|"medium"|"low"|"unknown"
  },
  modalities: { text: bool, image: bool, audio: bool, video: bool },
  reasoning_mode: bool,
  cache_status: "hit"|"miss"|"unknown",
  surface_metadata: object              // surface-specific, non-canonical
}
```

**Browser extension collector (v1):**
- Observes DOM changes (model selector, message stream)
- Counts input characters → estimated input tokens (heuristic: ~4 chars/token for English)
- Counts output message length → estimated output tokens
- Watches image/audio uploads
- Watches model selection changes
- Detects reasoning mode (e.g., "Extended thinking" toggle in Claude)

**API proxy collector (v2):**
- Parses request body (JSON, contains model, messages, etc.)
- Parses response body (contains usage, model, latency)
- Detects cache status (response metadata, when provided)
- This is ground truth

### 2.3 Layer 3 — Estimation Layer

The heart of Forest. Pluggable dimensions that reveal different aspects of the same `InteractionEvent` as `Observation`s. **Each dimension is a pure function.** The companion doesn't switch between them — it reveals whichever dimensions are enabled, all from the same place.

**Dimension interface (canonical):**

```
type Dimension = (event: InteractionEvent, db: ResearchDB) => Observation[]

type Observation = {
  id: string,
  dimension: string,                    // "environmental", "cost", "latency", ...
  kind: string,                         // "energy_estimate", "co2_estimate", ...
  value: { low: number, central: number, high: number, unit: string },
  confidence: "high"|"medium"|"low"|"unknown",
  methodology_version: string,
  citations: string[],                  // references into the ResearchDB
  display: {
    headline: string,                   // short, plain-language
    detail: string,                     // longer explanation
    comparison?: string                 // optional everyday comparison
  }
}
```

**v1 ships one dimension: the Environmental Dimension.** It produces three observations per interaction:
- Energy consumed (Wh)
- Water used (L)
- CO2 emitted (g)

**Future dimensions** (no v1 commitment — listed in the order of likely addition):
- Cost Dimension — estimated API cost in user's currency
- Latency Dimension — response time, time-to-first-token
- Context Dimension — context window usage over a session
- Compute Dimension — FLOPs, hardware utilization proxy
- Privacy Dimension — data residency, training data inclusion, cloud vs. local
- Capability Dimension — model benchmarks, best-use cases
- Trends Dimension — usage over time (requires local history)

### 2.4 Layer 4 — Data Layer

Two parts: the research database and local state.

**Research database:**
- Versioned, immutable, signed
- Shipped with the extension
- Updated via extension update mechanism
- No runtime network calls
- See `RESEARCH-METHODOLOGY.md` for the full structure

**Local state (in IndexedDB):**
- Session history — recent interactions, with TTL (e.g., 7 days default, user-configurable)
- Companion state — forest growth, season, time-of-day, biome
- User preferences — which dimensions to show, what comparisons to use, display density
- Detection rule versions — which version of platform-specific detection rules is active

**Sync (deferred to v2+):**
- Cross-device sync is **not v1**
- If added later, must be opt-in, end-to-end encrypted, and the user must own the data
- No analytics. No "phone home" except for explicit user actions (e.g., "report a problem" — local only)

### 2.5 Layer 5 — Presentation Layer

The companion UI. Renders observations as a living, evolving forest.

**Architecture:**
- Web Component (Custom Element) for reusability across surfaces
- Shadow DOM isolation (no host page CSS conflicts)
- Web Animations API (performant, reduced-motion aware)
- Receives `Observation` objects, not raw data
- Independent of which dimension produced them

**Visual design principles:**
- Calm, not anxious. Soft, not bright.
- Forest as **witness, not judge**. No punishment, no sickness, no decay.
- Evolves naturally with seasons, ambient light, time of day, session activity
- Reveals observations on demand (click, hover, focus) — not as popups, not as notifications
- Every observation includes a "view methodology" affordance

**State of the forest (v1 design — to be detailed in a design spec):**
- Trees grow and change with session activity (more activity, more growth — not punishment for less)
- Time of day affects lighting
- Day of year affects seasons (different flora, different color palette)
- Provider usage affects subtle biome shifts (differentiation, not judgment)
- No "your forest is dying" states. No "you've used too much" warnings.
- Cumulative session state is visible to the user, not a hidden number — a long conversation should show a longer observation history, not a scolding meter.

**Accessibility:**
- Full reduced-motion respect (`prefers-reduced-motion: reduce`)
- Screen reader announcements for new observations
- Color is never the only signal (icons + text accompany color)
- Keyboard navigation for all interactions
- ARIA labels for all companion elements

### 2.6 Layer 6 — Methodology Layer

Public, versioned, citable. The trust foundation.

- **Research database** — versioned JSON, public GitHub repo, signed releases
- **Methodology page** — public website with full documentation, citations, changelog
- **Version history** — every version archived, with changelog and reasoning
- **Citation export** — every observation can be exported with its methodology version and underlying sources
- **Community contribution** — open PRs for new research, model updates, methodology changes

This layer is not a product feature; it's the foundation. The surfaces are consumable because the methodology is credible.

---

## 3. Data Flow

```
[Host AI page / API / Process / IDE]
                ↓
   (DOM / network / process / extension API)
                ↓
[Surface-specific collector]
                ↓ emits
        [InteractionEvent]
                ↓ input to
   [Dimension(s) — pure functions]
                ↓ lookup
       [Research DB (immutable)]
                ↓ returns
       [Observation(s)]
                ↓ consumed by
        [Companion UI]
                ↓ renders
[User sees calm forest + on-demand observation]
```

The pipeline is unidirectional and pure at every step. Easy to test, easy to audit, easy to extend. The only stateful component is the presentation layer (forest state) and the data layer (local history, preferences).

---

## 4. Technology Choices

### 4.1 Browser Extension (v1)

- **Manifest V3** — current Chrome standard, Firefox-compatible
- **TypeScript** — for the core; companion UI can be vanilla JS for performance
- **Vite** for build — fast, simple, supports extension builds
- **Shadow DOM** for companion isolation
- **Web Animations API** for animations (not CSS keyframes, for reduced-motion control)
- **IndexedDB** for local state (via a thin wrapper, e.g., `idb-keyval`)
- **Playwright** for E2E tests (same pattern as Screen Monk — battle-tested for you)
- **Vitest** or **node:test** for unit tests
- **No runtime dependencies** for the production extension — all bundled

### 4.2 Research Database

- **JSON files** — versioned, signed, GitHub-hosted
- **JSON Schema** for validation — checked in CI
- **GitHub Releases** for public distribution
- **Optional Zenodo DOI** for academic citability

### 4.3 Methodology Page

- **Static site** — same ethos as the Screen Monk website (vanilla, no build, fast)
- **Subdomain of the Forest domain** — e.g., `methodology.forest.green`
- **Versioned** — every methodology page is tied to a research DB version
- **Dark, calm aesthetic** — consistent with the companion

### 4.4 API Proxy (v2)

- **Self-hostable** — user runs their own
- **Optionally hosted** — Forest runs a managed version with strict privacy guarantees
- **TypeScript + Fastify (or Hono)** — lightweight, fast, well-understood
- **SQLite** for local log if any (or no persistence by default)

### 4.5 Local Model Observer (v2.1)

- **Electron or Tauri** — cross-platform desktop app
- **Process inspection** — observes Ollama, LM Studio, Jan
- **Local-only** — same privacy stance as the extension

---

## 5. v1 Scope (Concretely)

The v1 deliverable:

1. **Chrome extension** published to Chrome Web Store
2. **Three platform collectors:** ChatGPT, Claude, Gemini
3. **One dimension:** Environmental
4. **Research database v0.1.0:** ~10 models, 3 providers, full citations
5. **Public methodology page:** full transparency, versioned with the DB
6. **GitHub repo:** all code open source
7. **Companion UI v0.1:** subtle, calm, Shadow DOM-isolated, reduced-motion aware
8. **Zero telemetry:** no network calls during normal use
9. **Documentation:** methodology, architecture, contributing guide, design spec

**Explicitly out of v1:**
- Other browsers (Firefox follows in v1.1)
- Other platforms (Perplexity, Grok, Copilot, etc.)
- Other dimensions (cost, latency, context, etc.)
- Cross-device sync
- Mobile
- Local models
- Enterprise features
- API proxy
- Accounts, analytics, telemetry of any kind
- Detection confirmation prompts (per your direction — detection is best-effort, confidence is shown, no interruption)

---

## 6. v1.1+ Additions

- **v1.1:** Firefox support
- **v1.2:** Perplexity, Grok collectors
- **v1.3:** Reasoning-mode-specific estimates (o1, o3 extended thinking)
- **v1.4:** Multi-modal estimates (image, audio)
- **v1.5:** Cost dimension (estimated API cost)
- **v1.6:** Time-of-day carbon intensity (Electricity Maps API or similar)

---

## 7. v2+ Roadmap

- **v2.0:** API proxy as a separate product (self-hosted + managed)
- **v2.1:** Local model observer (Ollama, LM Studio, Jan)
- **v2.2:** IDE plugin (VS Code, Cursor, Continue)
- **v2.3:** Latency dimension, context dimension
- **v3.0:** Enterprise dashboard (aggregated reporting)
- **v3.1+:** Capability dimension, privacy dimension, trends dimension
- **v3.x:** Cross-device sync (opt-in, E2E encrypted)

---

## 8. Risks and Mitigations

| Risk | Mitigation |
|------|------------|
| Provider model detection breaks when UI changes | Detection rules are versioned, community-contributed, with a fallback path. Versioned snapshots of DOM structure. |
| Detection has no user feedback loop (no prompts) | Open detection rules in a community repo; contributors update when UI changes. The companion shows confidence visibly (e.g., "Model: ~Claude 3.5 Sonnet" with the tilde signaling uncertainty). |
| Provider publishes incorrect sustainability data | All provider claims are cited, not assumed. Third-party research is preferred where available. Confidence is reflected in tier. |
| Research goes stale | Monthly research version cadence; explicit staleness indicators in the UI. |
| Browser store policies reject the extension | Read store policies early. Avoid "AI blocker" framing. Frame as an "AI awareness companion." Submit for review early to learn. |
| Performance impact on host page | Shadow DOM isolation, throttled observation (no global listeners), Web Animations API (GPU-accelerated). |
| Companion is too subtle to be useful | Iterate on design. "Subtle" is the goal, but not "invisible." |
| Companion is too intrusive | Reduced-motion respect, no notifications, no modals. The companion is a side element, not a popup. |
| Research DB becomes a maintenance burden | Community contribution model. Start with a small editorial group. |
| Local state storage grows unbounded | TTL-based pruning, IndexedDB quota monitoring. |
| Cross-device sync introduces privacy risk (if added) | Optional, opt-in, E2E encrypted, deferred to v2+ at earliest. |
| The "AI Observatory" scope leads to feature bloat | Strict v1 discipline. Architecture supports many dimensions; releases ship one at a time. The "one forest, never multiple widgets" hard rule keeps the presentation layer disciplined. The user never hears about the broader vision. |
| The platform ambition overshadows the v1 | The browser extension is the v1 and the only product today. The architecture is shaped for possible growth, but growth is not a promise and is not in the user-facing framing. |

---

## 9. Locked Decisions

These decisions are made. They shape the architecture, the roadmap, and the build order.

### Tier 1 — Sustainability and governance

1. **Funding model.** The product should be sustainable, but trust comes first.
   - Core extension: **free, always**.
   - Research methodology: **public, always**.
   - Future premium features (organizations, APIs, advanced analytics, historical insights): **optional**, behind a paid tier when they ship.
   - Users do not pay to see their own impact. Trust is not behind a paywall.

2. **Research DB governance.**
   - v1: editorial ownership stays with the founding team. Every change is reviewed, cited, and recorded.
   - v1.1+: community contributions accepted through a transparent review process (open PRs, public review criteria, proper citations required). Nothing enters the database without review and proper citations.

### Tier 2 — v1 release scope

3. **Cross-device sync.** Not in v1. Everything stays local. When sync is introduced, it must be **completely optional and privacy-preserving** (opt-in, E2E encrypted, user-owned).

4. **Browser support.** Chrome first. Firefox next (v1.1). Edge should work with minimal additional effort. Safari can wait.

5. **Companion persistence.** Yes. The forest remembers you — not through invasive tracking, but through **gentle continuity**. When you return, it feels like you're visiting the same place, not starting over. The forest state is stored locally; full session history is opt-in.

### Tier 3 — Can be deferred

6. **Open source license.** Default: **MIT for code, CC-BY-SA 4.0 for the research data**. This pairs well with the "research evolves independently" principle — anyone can fork the data, fork the code, and build their own consumer.

7. **Methodology page domain.** A subdomain of a `forest.*` domain (e.g., `methodology.forest.green`). Signals permanence and ties the trust story to the brand.

8. **Chrome Web Store submission timing.** Submit a private/unlisted listing **early** to learn the review process. Don't wait until v1 is feature-complete.

---

## 10. Hard Rules (non-negotiable)

These rules are not preferences. They are the structural commitments that keep Forest from becoming the kind of product it's trying to replace.

1. **One forest. Never multiple widgets.** No dashboards, no floating cards, no sidebars, no statistics windows, no overlays fighting for attention. Every capability emerges from the same living companion. Future dimensions (cost, latency, etc.) reveal themselves through the same companion, not through new interface surfaces.

2. **Witness, never judge.** The companion never punishes. It never becomes sick. It never loses leaves because someone asked more questions. Its evolution is natural, not reward-based. (Full design rationale: `COMPANION-DESIGN.md`.)

3. **Humility over authority.** The companion never implies certainty where none exists. Unknown is shown as unknown. Low confidence is shown as low confidence. Disagreements between sources are shown, not hidden.

4. **Local-first by default.** No telemetry. No analytics. No "phone home" during normal use. The only network calls are explicit user actions (e.g., "report a problem" with user consent, optional and local).

5. **Research and software evolve independently.** A new research version improves every estimate without requiring an extension update. The data layer is a separate product that the extension happens to consume.

6. **The extension must be obvious.** If a user has to learn anything before using Forest, we've already failed. No tutorials, no onboarding flows, no settings walls. Install → it works → the forest is there.

---

## 11. Next Steps

1. Finalize the research methodology (in `RESEARCH-METHODOLOGY.md`)
2. Design the research database schema (in `docs/RESEARCH-DB-SCHEMA.md` and `research/schema/v0.1.0.schema.json`)
3. Create the first research dataset (v0.1.0) in `research/datasets/v0.1.0.json`
4. Write `COMPANION-DESIGN.md` — the visual and behavioral spec for the forest witness
5. Build a comprehensive `PRODUCT.md` — the user-facing description of how Forest feels and evolves
6. Then and only then: build the Chrome extension skeleton (Manifest V3, TypeScript, Vite, Shadow DOM companion)
7. Implement the ChatGPT collector first; validate the InteractionEvent schema
8. Implement the Environmental Dimension as a pure function
9. Build the companion UI in Shadow DOM
10. End-to-end test with Playwright
11. Polish, accessibility audit, then Chrome Web Store submission

Steps 4 and 5 are equally important to step 2 and 3. **Design, research, and engineering evolve together. None ships ahead of the others.**

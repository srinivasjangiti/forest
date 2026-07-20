# Forest — AGENTS.md

> Conventions, stack, and design principles for the Forest browser extension.

This file is the entry point for any AI agent (or human collaborator) working on the Forest codebase. Read [`README.md`](README.md) and the constitution in [`docs/`](docs) first; this file focuses on **how to work** in the codebase.

---

## Project shape

```
Forest/
├── docs/                 ← constitution and design/research/architecture pillars
│   ├── MANIFESTO.md          read first
│   ├── DESIGN-LANGUAGE.md    read second
│   ├── MOTION-LANGUAGE.md    read third
│   ├── PRODUCT.md            read fourth
│   ├── COMPANION-DESIGN.md   read fifth
│   ├── RESEARCH-METHODOLOGY.md
│   └── ARCHITECTURE.md
├── research/             ← research database (the foundation, not the product)
│   ├── README.md
│   ├── CHANGELOG.md
│   ├── schema/
│   └── datasets/
└── extension/            ← the Chrome extension (the only product today)
    ├── AGENTS.md             (this file's extension-specific counterpart — see below)
    ├── README.md
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    ├── playwright.config.ts
    ├── public/manifest.json
    ├── scripts/              (build-orchestration helpers)
    ├── src/                  (production code)
    ├── tests/                (unit + e2e)
    └── dist/                 (build output; generated)
```

There is also a [`extension/AGENTS.md`](extension/AGENTS.md) — extension-specific build/test/architecture notes.

---

## Engineering principles (binding)

The full set is in the manifesto. Restated as engineering rules:

- **Humility over authority.** Never fake precision. Show confidence. Show uncertainty. Show disagreements. (See `docs/RESEARCH-METHODOLOGY.md` §1.)
- **Transparency over secrecy.** The research is public. The methodology is public. The code is open source.
- **One forest. Never multiple widgets.** No dashboards, no sidebars, no notifications. The companion is the only UI. (See `docs/ARCHITECTURE.md` §10.)
- **Witness, never judge.** The companion never punishes. Never becomes sick. Never loses leaves because someone asked more questions.
- **The right to be ignored.** The forest waits. No notifications. No "come back." No "while you were away."
- **Local-first by default.** No telemetry. No analytics. No "phone home" during normal use.
- **Research and software evolve independently.** A new research version improves every estimate without a code release.
- **Nothing temporary unless it accelerates learning.** No temporary UI, no temporary architecture, no temporary animation system. Only placeholder data is allowed to be temporary. **This rule is the most important one for engineering work.** Every line you write should be expected to survive to v1. If a piece of code is throwaway, you should either delete it now or flag it explicitly as a placeholder.

---

## Stack

- **Language:** TypeScript (strict mode). All new code in `.ts` / `.tsx`.
- **Build:** Vite for the content script (IIFE), esbuild for the background service worker (ESM). Both orchestrated by `package.json` `build` script.
- **Test:** Vitest (unit), Playwright (E2E — currently deferred to M2).
- **DOM:** Native Web Components (`customElements.define`), Shadow DOM, Web Animations API. No framework. No JSX. No runtime dependencies for the production extension.
- **Extension target:** Chrome 114+ (Manifest V3).
- **Node:** 18+ for dev tooling.

### No production runtime dependencies

The bundled extension (`dist/content.js`) is ~36 kB. The background service worker is ~500 B. Both are framework-free. Do not add runtime dependencies without strong reason; if a library would be a 50 kB+ addition, find a smaller solution or build it inline.

---

## File and module conventions

- **Path conventions:** Lowercase, hyphenated, descriptive (`forest-companion.ts`, `time-of-day.ts`, not `ForestCompanion.ts` or `timeOfDay.ts`).
- **Module system:** ESM. All imports use the `.js` extension (TypeScript ESM convention) even for `.ts` source files. Vite/esbuild handle the resolution.
- **No circular imports.** If two modules need each other, introduce a third.
- **One concern per file.** A file called `wind.ts` should not also export a theme palette.
- **Types are the contract.** `src/data/types.ts` is the single source of truth for the data pipeline. The types in that file are stable across milestones; the implementations change.

### Naming

- **Types:** PascalCase, no `I` prefix (`Observation`, not `IObservation`).
- **Functions:** camelCase, verb-noun when possible (`reveal`, `setAttentive`, `timeOfDayNow`).
- **Constants:** UPPER_SNAKE_CASE for module-level constants (`FOREST_PALETTES`, `EMERGE_DURATION_MS`).
- **CSS custom properties:** `--forest-*` prefix (`--forest-sky-top`, `--forest-celestial-color`).
- **DOM IDs/classes:** `forest-*` prefix (`forest-stage`, `forest-reveal`, `forest-tree`).
- **Custom element tag:** `forest-companion` (single tag, the only custom element we register).

---

## Testing

- **Unit tests** live in `extension/tests/*.test.ts` (one file per module area: theme, motion, data). Use Vitest. Tests should be deterministic; avoid `Date.now()` and `performance.now()` direct calls — use parameterizable functions instead.
- **E2E tests** are deferred to M2 (manual verification for M1). When revived, they will live in `extension/tests/e2e/`.
- **No flaky tests.** If a test can't be made deterministic, it's not a test yet — it's a TODO.
- **Run tests before committing:** `npm test`.

---

## Build and ship

- `npm run typecheck` — TypeScript type check (no emit).
- `npm run build` — full build: typecheck → Vite content → esbuild background → copy manifest.
- `npm test` — unit tests.
- `npm run clean` — remove `dist/`.

The `dist/` output is what gets loaded into Chrome via `chrome://extensions` → **Load unpacked** → select `dist/`.

---

## Adding a new dimension (the way Forest grows)

When the v1.5+ dimensions (cost, latency, etc.) land, the pattern is:

1. **Add the type** to `src/data/types.ts` (e.g., `DimensionSlug` gets a new entry).
2. **Write the dimension module** at `src/estimation/dimensions/{slug}.ts` as a pure function `Dimension = (event, db) => Observation[]`.
3. **Wire it into the pipeline** (`src/pipeline.ts`) — no other changes needed.
4. **Update the companion's reveal content** to render the dimension's `display.headline`.

The companion itself does not change. The same forest, the same reveal mechanism, the same motion language. Only the data shape grows.

---

## Adding a new ecosystem (the way Forest grows visually)

Future ecosystems (Japanese garden, desert at sunset, etc.) follow the same pattern:

1. **Add the ecosystem** to `src/theme/ecosystem.ts` with a slug and a `palettes` mapping.
2. **Add the scene composition** to `src/companion/scenes/{slug}.ts` (an SVG-like function that returns a scene description).
3. **Update the companion** to use the selected ecosystem's scene + palette.

The motion language, the reveal mechanism, the breath, the drift — all unchanged. Only the visual surface evolves.

---

## What NOT to do

- **Do not add a popup, options page, or side panel.** The companion is the only UI. The hard rule.
- **Do not add telemetry, analytics, or "phone home" calls.** The extension works fully offline.
- **Do not add "loading" spinners, progress bars, badges, or notifications.** Forest does not perform urgency.
- **Do not add user prompts in the v1 detection path.** Detection is best-effort; confidence is shown openly. (This may change for explicit features in v2+.)
- **Do not add frameworks (React, Vue, Svelte, etc.).** Vanilla Web Components. The reason: a forest is a place, not an app.
- **Do not break the manifest's `matches` patterns** by adding ad-hoc domains. New platforms go through the editorial process.
- **Do not write code that you expect to throw away.** If a piece of code is throwaway, it should either be a placeholder (data only) or not exist.

---

## Asking the user

The user (Srinivas Jangiti) trusts the agent to make judgment calls within the constitution. The constitution is in `docs/`. Read it before asking a question.

The user does **not** want:
- A checklist of confirmations
- "Should I do X or Y?" when the answer is obvious from the constitution
- Marketing-style summaries of work done
- Sycophantic affirmations

The user **does** want:
- Direct opinions with reasoning
- Honest engineering tradeoffs
- Pushback when something is wrong
- Quiet competence, not constant narration
- A red-pen review of the work, not a green-checkmark celebration

When in doubt, default to the constitution. When the constitution is silent, default to the simplest path that survives to v1.

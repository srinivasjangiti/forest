# Extension — AGENTS.md

> Extension-specific build, test, and architecture notes.

The project-level conventions are in [`../AGENTS.md`](../AGENTS.md). This file covers the extension-specific details that change as the codebase grows.

---

## Build pipeline

```
src/content/index.ts
        │
        ▼
   vite build           (IIFE format, inline dynamic imports)
        │
        ▼
   dist/content.js      (the content script — bundled to ~36 kB)
        │
        │   (parallel)
        ▼
src/background/index.ts
        │
        ▼
   scripts/build-background.mjs
        │  (uses esbuild; ESM format, no bundling needed)
        ▼
   dist/background.js   (the service worker — ~500 B)
        │
        ▼
   scripts/copy-manifest.mjs
        │
        ▼
   dist/manifest.json   (the extension manifest)
```

The full `dist/` is what Chrome loads. It contains exactly:
- `content.js` (+ source map)
- `background.js` (+ source map)
- `manifest.json`

No other files. No HTML. No asset chunks.

---

## Dev / test commands

```bash
# install
npm install

# typecheck
npm run typecheck

# unit tests (Vitest)
npm test
npm run test:watch      # watch mode

# build
npm run build
npm run build:content   # only the content script
npm run build:background # only the background worker

# clean
npm run clean
```

---

## Debugging the build

**Load into Chrome:**
1. `npm run build`
2. Open `chrome://extensions`
3. Enable **Developer mode**
4. **Load unpacked** → select the `dist/` directory
5. Visit a URL matching the manifest's `matches` patterns:
   - Production: `https://chat.openai.com/*`, `https://chatgpt.com/*`, `https://claude.ai/*`, `https://gemini.google.com/*`
   - Dev only: `http://localhost/*` (served by `tests/e2e/server.mjs`)
6. The companion should appear in the bottom-right corner
7. Press **Ctrl/Cmd+Shift+F** to trigger a synthetic reveal (cycles through the three confidence tiers)

**Useful in DevTools:**
- `window.__forest.fire()` — fire a synthetic interaction from the page console
- Inspect the companion's Shadow DOM: `document.querySelector('forest-companion').shadowRoot`

---

## Architecture in one screen

```
                ┌─────────────────────────────────────────┐
                │  Surface (browser page, AI chat)         │
                └─────────────────────────────────────────┘
                                  │
                                  ▼
                ┌─────────────────────────────────────────┐
                │  Collector (M1: placeholder)            │
                │  In M2: real ChatGPT / Claude / Gemini   │
                └─────────────────────────────────────────┘
                                  │  emits InteractionEvent
                                  ▼
                ┌─────────────────────────────────────────┐
                │  Estimator (M1: placeholder)            │
                │  In M3: real research-DB engine          │
                └─────────────────────────────────────────┘
                                  │  emits Observation
                                  ▼
                ┌─────────────────────────────────────────┐
                │  Companion (production, real)            │
                │  <forest-companion> Web Component        │
                │  Shadow DOM, motion system, theme        │
                └─────────────────────────────────────────┘
```

The pipeline is wired in `src/pipeline.ts`. The two interfaces that change between milestones are `Collector` (`src/collection/collector.ts`) and `Estimator` (`src/estimation/estimator.ts`). Everything else survives.

---

## Module map (M1)

```
src/
├── data/
│   ├── types.ts              ← contract: stable across milestones
│   └── placeholder.ts        ← M1 only; replaced in M3
├── theme/
│   ├── time-of-day.ts        ← clock → dawn/day/dusk/night
│   ├── palettes.ts           ← per-time-of-day color palettes
│   ├── ecosystem.ts          ← ecosystem registry (v1: forest)
│   └── apply.ts              ← palette → CSS custom properties
├── motion/
│   ├── breath.ts             ← the slow oscillation
│   ├── drift.ts              ← drifting elements
│   ├── sway.ts               ← wind-driven branch movement
│   └── emerge.ts             ← the moment of revelation
├── util/
│   ├── wind.ts               ← invisible wind model (Mulberry32 PRNG)
│   └── prefers-reduced-motion.ts
├── companion/
│   ├── forest-companion.ts   ← the <forest-companion> Web Component
│   ├── scene.ts              ← the SVG scene composition
│   ├── styles.ts             ← the shadow-DOM styles (CSS)
│   └── types.ts              ← the Companion interface
├── collection/
│   └── collector.ts          ← Collector interface + M1 placeholder
├── estimation/
│   └── estimator.ts          ← Estimator interface + M1 placeholder
├── pipeline.ts               ← the production wiring (survives every milestone)
├── content/
│   └── index.ts              ← content-script entry
└── background/
    └── index.ts              ← service worker
```

---

## Constants that are not constants

These are the values that will likely change as the design evolves, but the *shape* is stable:

- `EMERGE_DURATION_MS`, `HOLD_DURATION_MS`, `FADE_DURATION_MS` — timing of the reveal
- `BREATH_PERIOD_IDLE_MS`, `BREATH_PERIOD_ATTENTIVE_MS` — speed of the breath
- `FOREST_DRIFTS` — paths of drifting elements
- Per-time-of-day color values in `theme/palettes.ts`
- Tree silhouettes in `companion/scene.ts` — these are explicitly placeholders for visual exploration

The visual exploration phase will refine these. The shape of the data, the shape of the pipeline, the shape of the companion — all stable.

---

## What changes per milestone

| | M1 (current) | M2 | M3 | v1 |
|---|---|---|---|---|
| `data/placeholder.ts` | placeholder | placeholder | **real** | real |
| `collection/collector.ts` | placeholder | **real** | real | real |
| `estimation/estimator.ts` | placeholder | placeholder | **real** | real |
| `content/index.ts` | debug trigger + bootstrap | platform detection | (unchanged) | (unchanged) |
| `companion/forest-companion.ts` | production | production | production | production |
| `theme/`, `motion/`, `util/` | production | production | production | production |
| `pipeline.ts` | production | production | production | production |
| `background/index.ts` | install log | install log + shared state | + research DB version check | (unchanged) |
| Manifest `matches` | localhost + AI platforms | AI platforms only | (unchanged) | (unchanged) |
| `dist/` size | ~38 kB | ~40 kB (more detection) | ~120 kB (research DB bundled) | (unchanged from M3) |

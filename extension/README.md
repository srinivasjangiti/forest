# Forest — Extension

> Forest is a browser companion that quietly helps you understand the hidden side of AI.

This is the **Milestone 1 (Companion MVP)** build of the Forest extension. The companion, animation system, theme engine, Shadow DOM isolation, extension lifecycle, and UI are all production code. Only the data is fake — the collector and estimator are placeholders that emit synthetic observations. The real collectors and the real research engine arrive in M2 and M3.

See [`../docs/`](../docs) for the philosophy (manifesto, design language, motion language, product spec, companion design, research methodology, architecture) and [`../research/`](../research) for the research database that will power M3.

## Status

**Milestone 1 — Companion MVP (current)**
- Chrome extension (Manifest V3)
- Shadow-DOM-isolated companion Web Component
- Production motion system (wind, breath, drift, sway, emerge)
- Time-of-day theme system (dawn / day / dusk / night palettes)
- Forest ecosystem (the only ecosystem in v1; the architecture supports more)
- Reduced-motion respect (full)
- Accessibility: focusable, screen-reader announcements, keyboard dismiss
- Placeholder data (3 confidence tiers: high / medium / low)
- Debug trigger: Ctrl/Cmd+Shift+F or `window.__forest.fire()`
- Unit tests (theme, motion, data pipeline)
- E2E test (Playwright, loads the extension into real Chrome)

**Milestone 2 — Awareness MVP (next)**
- Real ChatGPT / Claude / Gemini detection
- Real response detection
- Placeholder data still feeds the pipeline

**Milestone 3 — Research MVP**
- Research database v0.1.0 wired into the estimator
- Confidence, methodology, citations visible
- This is the moment the placeholder data goes away

**Milestone 4 — Ship**
- Polish, performance, accessibility audit
- Chrome Web Store submission

## Develop

```bash
# install
npm install

# build (produces dist/content.js, dist/background.js, dist/manifest.json)
npm run build

# type-check only
npm run typecheck

# unit tests
npm test

# E2E tests (Playwright; requires a built dist/ and Chromium)
npm run test:e2e
```

## Load into Chrome (developer mode)

1. Run `npm install` and `npm run build`
2. Open `chrome://extensions`
3. Enable **Developer mode** (top right)
4. Click **Load unpacked** and select the `dist/` directory
5. Visit any of the URL patterns in `public/manifest.json` (ChatGPT, Claude, Gemini)
6. The companion should appear in the bottom-right corner of the page
7. Press **Ctrl/Cmd + Shift + F** to trigger a synthetic reveal (cycles through the three confidence tiers)

## Architecture (the part that survives to v1)

```
src/
├── data/
│   ├── types.ts            ← canonical contract; survives every milestone
│   └── placeholder.ts      ← M1 only; replaced by real data in M3
├── theme/
│   ├── time-of-day.ts      ← clock → dawn / day / dusk / night
│   ├── palettes.ts         ← per-time-of-day color palettes (v1: forest)
│   ├── ecosystem.ts        ← ecosystem registry (v1: forest only)
│   └── apply.ts            ← palette → CSS custom properties
├── motion/
│   ├── breath.ts           ← the slow oscillation
│   ├── drift.ts            ← drifting elements
│   ├── sway.ts             ← wind-driven branch movement
│   └── emerge.ts           ← the moment of revelation
├── util/
│   ├── wind.ts             ← invisible wind model
│   └── prefers-reduced-motion.ts
├── companion/
│   ├── forest-companion.ts ← the <forest-companion> Web Component
│   ├── scene.ts            ← the SVG scene composition
│   ├── styles.ts           ← the shadow-DOM styles
│   └── types.ts            ← the Companion interface
├── collection/
│   └── collector.ts        ← Collector interface + M1 placeholder
├── estimation/
│   └── estimator.ts        ← Estimator interface + M1 placeholder
├── pipeline.ts             ← the production wiring (survives)
├── content/
│   ├── index.html          ← Vite entry
│   └── index.ts            ← content-script entry
└── background/
    └── index.ts            ← service worker
```

**The only files that change between M1 and v1:**
- `data/placeholder.ts` → real data
- `collection/collector.ts` → real collectors
- `estimation/estimator.ts` → real engine

**The files that don't change:**
- Everything else.

This is the engineering rule *Nothing temporary unless it accelerates learning* made concrete.

## What the user sees

Open any AI chat page. The forest appears in the bottom-right corner. The trees breathe. A leaf drifts. A branch sways with an invisible wind. Press Ctrl/Cmd+Shift+F — the forest becomes subtly more attentive, a single line emerges from the scene under the moon, holds for a few seconds, and fades. The line is one of three pre-baked observations, cycling through high / medium / low confidence each time.

Click the line — a small detail panel appears with the methodology version, the confidence, the value range, the research version. Press Escape or click the close button — it dismisses.

That's the M1 experience. If we don't fall in love with it, we stop and iterate.

## License

- Code: MIT
- Research data: CC-BY-SA 4.0

# Forest

> Forest is a browser companion that quietly helps you understand the hidden side of AI.

A browser extension that lives in the corner of the page on AI chat sites. When a response arrives, the companion reveals a single line of plain language about one aspect of what just happened — the environmental cost, in v1. It does not score you. It does not judge you. It does not try to change how you use AI. It simply makes the invisible visible, the way a window makes weather visible.

The brand is the philosophy. The product is the extension. The first dimension Forest explains is environmental impact; future dimensions may include cost, latency, context, capability, and privacy. The companion reveals each dimension through the same forest, in the same way, with the same humility.

## Repository

```
Forest/
├── docs/                    ← the constitution and the design/research/architecture pillars
│   ├── MANIFESTO.md
│   ├── DESIGN-LANGUAGE.md
│   ├── MOTION-LANGUAGE.md
│   ├── PRODUCT.md
│   ├── COMPANION-DESIGN.md
│   ├── RESEARCH-METHODOLOGY.md
│   └── ARCHITECTURE.md
├── research/                ← the research database (the foundation, not the product)
│   ├── README.md
│   ├── CHANGELOG.md
│   ├── schema/
│   └── datasets/
└── extension/               ← the Chrome extension — the only user-facing product
    ├── README.md
    ├── package.json
    ├── manifest.json
    ├── src/
    ├── tests/
    └── dist/                ← built output (after `npm run build`)
```

## Read this first

If you are new to Forest, read the docs in this order:

1. [`docs/MANIFESTO.md`](docs/MANIFESTO.md) — the constitution
2. [`docs/DESIGN-LANGUAGE.md`](docs/DESIGN-LANGUAGE.md) — the emotional rules
3. [`docs/MOTION-LANGUAGE.md`](docs/MOTION-LANGUAGE.md) — the movement philosophy
4. [`docs/PRODUCT.md`](docs/PRODUCT.md) — the user experience
5. [`docs/COMPANION-DESIGN.md`](docs/COMPANION-DESIGN.md) — the companion spec
6. [`docs/RESEARCH-METHODOLOGY.md`](docs/RESEARCH-METHODOLOGY.md) — the foundation
7. [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — the engineering

Then look at the extension in [`extension/`](extension).

## Engineering principles (binding)

From the manifesto, restated as engineering rules:

- **Humility over authority.** Never fake precision. Show confidence. Show uncertainty. Show disagreements.
- **Transparency over secrecy.** The research is public. The methodology is public. The code is open source.
- **One forest. Never multiple widgets.** No dashboards, no sidebars, no notifications. The companion is the only UI.
- **Witness, never judge.** The companion never punishes. Never becomes sick. Never loses leaves because someone asked more questions.
- **The right to be ignored.** The forest waits. No notifications. No "come back." No "while you were away."
- **Local-first by default.** No telemetry. No analytics. No "phone home" during normal use.
- **Research and software evolve independently.** A new research version improves every estimate without a code release.
- **Nothing temporary unless it accelerates learning.** No temporary UI, no temporary architecture, no temporary animation system. Only placeholder data is allowed to be temporary.

## License

- **Code** (extension, scripts, build tooling): MIT
- **Research data** (`research/datasets/`): CC-BY-SA 4.0
- **Documentation** (`docs/`): CC-BY-SA 4.0

The brand (the name "Forest", the visual identity, the design system) is the durable product. The data and the code are open.

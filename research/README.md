# Forest Research Database

The research database is the durable asset of Forest. It is a **versioned, immutable, publicly published, living knowledge base** about the AI systems Forest observes. The browser extension is one consumer of it. Researchers, journalists, and other tools can be others.

The research is the **foundation** of Forest. The **experience is the product**. The methodology and its full rationale are in [`docs/RESEARCH-METHODOLOGY.md`](../docs/RESEARCH-METHODOLOGY.md). This README is a short tour.

---

## Structure

```
research/
├── README.md              ← you are here
├── CHANGELOG.md           ← every research version, what changed, why
├── schema/
│   └── v0.1.0.schema.json ← JSON Schema for validating dataset files
└── datasets/
    └── v0.1.0.json        ← the current research dataset
```

Each dataset is a single JSON file, validated against the corresponding schema. The schema is versioned with the data. A new dataset version is published as a GitHub Release with a signed asset, a changelog entry, and a permanent URL.

---

## What the Database Knows

The database holds records of five kinds:

- **Providers** — OpenAI, Anthropic, Google DeepMind, etc. Their regions, PUE, energy mix, water use, sustainability commitments, audits.
- **Models** — GPT-4o, Claude 3.5 Sonnet, Gemini 1.5 Pro, etc. Their class, architecture, parameters, multi-modal capability, release status.
- **Hardware** — H100, A100, TPU v5p, etc. Their TDP, throughput, utilization, embodied cost.
- **Regions** — US-East, EU-West, etc. Their grid carbon intensity, water stress, PUE defaults.
- **Estimation coefficients** — energy/water/CO2 per token for `(model, hardware, batching)` combinations.

Each record is not just a row of numbers — it is a *page of knowledge* with confidence, sources, assumptions, known unknowns, regional considerations, methodology version, editorial notes, and a list of future improvements. A reader of the database should be able to answer not only *"what does Forest believe?"* but also *"why does Forest believe it?"* and *"what would change Forest's mind?"*

---

## Versioning

The research database follows semver-like versioning in the form `YYYY.MM.DD-X.Y.Z`:

- **Major (`X`)** — when methodology changes substantively (rare)
- **Minor (`Y`)** — when new providers or models are added (monthly cadence)
- **Patch (`Z`)** — when individual data points are corrected or updated (as needed)

The browser extension ships with a current research version and updates as the user updates the extension. **No runtime network calls.** The methodology version is displayed in the companion UI on every observation.

---

## The v0.1.0 Dataset

The current dataset covers:

- **3 providers:** OpenAI, Anthropic, Google DeepMind
- **~10 models:** current generation (GPT-4o, GPT-4 Turbo, o1-preview, o1-mini, o3-mini, Claude 3.5 Sonnet, Claude 3 Opus, Claude 3.5 Haiku, Gemini 1.5 Pro, Gemini 2.0 Flash)
- **3 hardware families:** H100, A100, TPU v5p
- **4 regions:** US-East, US-West, EU-West, Asia-Pacific
- **Estimation coefficients** for each `(model, hardware, request_size_class)` combination

Every record carries:

- `summary` — plain-language description
- `confidence` — overall confidence tier
- `sources` — citations with URL, date, snippet, caveats
- `last_reviewed`, `last_updated`
- `assumptions`, `known_unknowns`, `regional_considerations`
- `methodology_version`
- `notes` — editorial notes, including disagreements
- `future_improvements` — what we'd add with more research
- `editorial_history` — append-only log of changes

This is a **first cut**, not a final word. The data is honest about its limitations. Every record's `notes` and `known_unknowns` fields name what's missing. That's the point.

---

## How to Read the Database

The dataset is a single JSON file. Open it in any editor; it's formatted for human readability. The top-level structure is:

```
{
  "version": "2026.07.20-0.1.0",
  "methodology_version": "0.1.0",
  "released": "2026-07-20",
  "providers": [...],
  "models": [...],
  "hardware": [...],
  "regions": [...],
  "coefficients": [...]
}
```

Each array holds records of the corresponding kind. Every record has a `kind` field, the shared base fields, and kind-specific fields.

The schema in `schema/v0.1.0.schema.json` defines the structure formally. The dataset validates against the schema.

---

## How to Contribute (v1.1+)

For v1, editorial ownership stays with the founding team. From v1.1 onward, the database accepts community contributions through a transparent review process.

A contribution is a pull request to the dataset file. It must include:

- The new or updated record(s)
- The source(s) for any new data, with URL, publication date, retrieval date
- A confidence assessment with reasoning
- A clear statement of what's known and what isn't
- A note in the `editorial_history` field

Reviews follow the criteria in `docs/RESEARCH-METHODOLOGY.md` §10. Nothing enters the database without review and proper citations. The database's credibility is its durability.

---

## License

The research database is licensed under **CC-BY-SA 4.0**. The code that processes it (the schema, validation, estimation engine) is licensed under **MIT**. This pairing is intentional: anyone can fork the data, fork the code, and build their own consumer. Forest is not a moat; Forest is a witness.

---

## What This Is Not

The research database is not a vendor comparison. It is not a leaderboard. It is not a "green AI" certification. It is not a marketing asset for any provider.

It is a knowledge base, kept honest by humility, transparency, and reproducibility. It is the foundation of a product that takes the invisible parts of AI and makes them visible — without judgment, without scoring, without agenda.

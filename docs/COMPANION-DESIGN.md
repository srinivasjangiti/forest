# Forest Companion Design

> The visual and behavioral spec for the Forest witness.

This document defines the companion. It is the design pillar of Forest. The research pillar lives in `RESEARCH-METHODOLOGY.md`. The engineering pillar lives in `ARCHITECTURE.md`. The user experience pillar lives in `PRODUCT.md`. All four are interdependent. **None ships ahead of the others.**

The companion is the product. The research exists to make the companion trustworthy. The engineering exists to make the companion real. The methodology is in service of the experience — never the other way around.

---

## 1. The Companion Is Not a Mascot

Most products make mascots: creatures that wave, dance, celebrate, and emote. They perform. They react. They try to make you feel something on demand.

The Forest companion is none of these.

The Forest companion is a **presence**. A place. A witness.

It does not perform for the user. It does not react to please. It does not try to make the user feel anything. It simply *exists*, in a small corner of the screen, the way a window onto a real forest would exist in a real room. The user looks at it when they want. The user forgets about it when they don't. The companion is unaffected by whether it is being looked at.

This is the radical choice. The companion is not for the user. The user is *visiting* the companion. The companion has its own rhythms — time of day, season, weather, ambient light. It changes when no one is watching. It is not waiting for you to notice.

That is what makes it feel alive.

---

## 2. The Midnight Scene (the north star)

This is the moment Forest is designed around:

> Imagine opening ChatGPT at midnight.
>
> A tiny moon appears behind the trees.
> Fireflies drift slowly.
> A soft breeze moves the leaves.
>
> You ask AI a question.
>
> The forest breathes.
> A single line appears.
>
> *"Estimated impact: Enough energy to power an LED bulb for 18 minutes."*
>
> Then silence again.

This is the entire design. Every decision in this document either serves this moment or is removed.

Note what is *not* in this moment:

- No badge
- No notification
- No popup
- No card with three numbers and a methodology link
- No "your weekly impact" digest
- No "you've used 12% more energy this week" comparison
- No guilt, no judgment, no scoring, no color-coded warning
- No wave, no dance, no celebration
- No personality performance

What *is* in this moment:

- A scene with depth and quiet
- Natural motion (drifting, breathing, not animated gestures)
- A single line of plain language
- Silence
- Trust through restraint

The animation communicates more than the text. That is the design rule.

---

## 3. Visual Philosophy

### 3.1 Restraint over decoration

Every visual element must earn its place by serving the witness metaphor. If a visual element does not contribute to the feeling of *a real place observed in a real moment*, it is decoration and is removed.

The visual vocabulary is small:

- **Trees** — silhouettes, soft, layered
- **Light** — ambient, time-of-day, never spotlight
- **Sky** — present but not dominant; carries time and weather
- **Ground** — minimal, almost implied
- **Movement** — leaves, branches, drift, breath; never gesture

Nothing else belongs. No character. No face. No tool. No badge.

### 3.2 Color, light, palette

The palette is restrained and atmospheric. No bright accents, no "brand color" used to draw attention. Color carries meaning only through natural association:

- Day: pale sky, soft greens, gentle light
- Dusk: deeper blues, warmer tree silhouettes, first stars
- Night: deep blue-black, moon, fireflies, sparse light
- Dawn: returning warmth, soft gold, dew

The forest is a different forest at different times. This is the *only* use of time-based variation in the companion.

Provider presence (see §7) is reflected in subtle flora shifts — not in color identity. A forest that has seen more Claude interactions is not "purple" — it has a slightly different species mix, a different canopy density. The user should never think of Forest as a "ChatGPT forest" or a "Claude forest." The forest is the forest. The provider presence is a quiet undertone.

### 3.3 Depth, not flatness

The companion has layers: foreground trees, midground, background, sky. This is the difference between a logo and a scene. The depth is what makes it feel like a place rather than an icon. The depth is what makes parallax and ambient movement feel natural.

Layered depth also gives the design space to hide the moments of revelation (a single line of text appearing) without disrupting the scene. The line emerges from the scene, not on top of it.

---

## 4. Animation Language

The animation is the personality. Get the animation right and the personality is established. Get it wrong and the companion becomes a graphic.

### 4.1 The five motions

There are exactly five kinds of motion in the companion. Every animation is a combination of these:

1. **Breathing** — subtle scale or opacity oscillation, slow, continuous. The forest is alive; it inhales and exhales. The breath rate is tied to activity (a conversation in progress: a touch faster; idle: barely perceptible).

2. **Drifting** — slow, non-linear movement of small elements (leaves, fireflies, dust motes, petals). Never linear. Always easing. Always slow. The drift is the texture of "alive" — without it, the scene is a still image.

3. **Swaying** — gentle bending of branches, grasses, reeds. Driven by an invisible wind, not by user input. The wind has its own slow variation.

4. **Falling** — a leaf detaching, a petal, a snowflake. Rare. When it happens, it should feel like an event, not a particle effect. Once every few minutes, at most.

5. **Emerging** — when a dimension of an interaction is revealed (a single line of text), it appears from the scene, not over it. A leaf unfolds, a firefly lands, a wisp rises. The text arrives; it does not pop. After a few seconds, it fades; the scene continues.

No other motion is allowed. No bouncing. No spinning. No celebration. No reaction animations to user input. The companion does not "respond" to the user. It is the user's window onto a place that exists independently of them.

### 4.2 Speed and rhythm

- The default rhythm is **slow**. 8–15 seconds for a full breath cycle. 20–40 seconds for a leaf to drift across the scene. Several minutes for a falling element.
- Faster motion is reserved for **active conversation**. Even then, the change is subtle — a small uptick in breath rate, a slightly more energetic drift. The companion is *attentive*, not excited.
- Idle motion is the slowest. The forest at rest is almost still.

Speed is the most powerful signal the companion has. Slow means calm. Slightly faster means attentive. Nothing else. No fast means excited, because the companion is never excited.

### 4.3 Reduced motion

`prefers-reduced-motion: reduce` is fully respected:

- The breath becomes a static state (no oscillation)
- Drift is removed
- Sway is removed
- Falling is removed
- Emerging becomes a simple fade

The companion still feels alive through its layered depth, ambient light, and time-of-day palette — but it does not move. A still forest is still a forest. This is non-negotiable.

---

## 5. The Moment of Revelation

This is the only moment where the companion communicates *about* an interaction. Everything else is atmosphere.

### 5.1 The rule of one

When a dimension of the current interaction is revealed, exactly **one** line appears. Not a card. Not a panel. Not a popup. One line.

The line is plain language. No jargon. No units unless they help comprehension. An example:

> *"Estimated impact: Enough energy to power an LED bulb for 18 minutes."*

Not:

> *"Energy: 0.001 kWh | CO₂: 0.4g | Water: 0.02L | Methodology v0.1.0 | Confidence: medium"*

The line is the headline. The methodology, the numbers, the confidence — all of that is one click away. The line is what the user sees. The detail is what the user finds if they want it.

### 5.2 How the line appears

The line emerges from the scene. Not above it. Not beside it. *From* it.

Possible mechanisms (to be detailed by visual exploration):

- A leaf unfurls, and the text is written on it
- A firefly lands, and its glow forms the text
- A wisp rises from the ground, and the text trails in it
- The moon brightens, and the text appears in its light

The exact mechanism is a design choice; the principle is fixed: the text *belongs* to the scene, not to the UI chrome. The line is part of the forest for a moment, then it fades, and the forest is the forest again.

### 5.3 How the line disappears

After 4–8 seconds (depending on length), the line fades. Not dismisses — fades. The companion does not have a "close" button because the companion is not a popup. The text was there; now it isn't. The forest continues.

If the user wants to see the line again, they hover or click. The companion holds recent observations quietly. There is no log surfaced in the companion itself — if the user wants history, that lives in the product spec, not in the companion.

### 5.4 What the line says

The line is generated from a dimension's `display.headline` field. The default for the Environmental dimension in v1 is a single sentence in the form:

> *"Estimated impact: [everyday comparison]."*

The everyday comparison is the entire game. *"Enough energy to power an LED bulb for 18 minutes"* is the kind of comparison that lands. *"0.001 kWh"* is not. The research DB provides comparison candidates; the line is selected for clarity and emotional resonance without crossing into guilt.

Forbidden phrasings:

- "You used..." (judgment)
- "Your impact is..." (judgment, also factually wrong — it's the AI's impact, not the user's)
- "This conversation consumed..." (true but accusatory)
- Anything with a color-coded warning
- Anything that implies a moral failing

Preferred phrasings:

- "Estimated impact: ..."
- "About the energy of ..."
- "Roughly the same as ..."

The line is observational, not accusatory. It describes the world. It does not score the user.

---

## 6. States

The companion has a small number of states. They are felt, not announced.

| State | What the user perceives |
|-------|-------------------------|
| **Idle** | The forest at rest, slow drift, soft breath. No observation has happened recently. |
| **Attentive** | Subtle uptick in breath and drift. A conversation is happening or has just happened. No line is showing yet. |
| **Revealing** | A single line is emerging from the scene. The line is visible. |
| **Holding** | The line is visible, but the scene is still moving. The user can hover to keep it; otherwise it fades. |
| **After** | The line has faded. The forest continues. The session is recorded (if history is enabled) but not displayed. |

There is no "error" state. There is no "warning" state. There is no "achievement unlocked" state. The companion is not gamified. The companion is not evaluative.

When a dimension cannot produce an estimate (low confidence, unknown model, etc.), the companion does not change. It simply does not reveal. The forest is the same. This is humility expressed through the absence of performance.

---

## 7. Provider Presence

The forest subtly reflects the AI providers the user interacts with. This is **differentiation, not judgment**.

### 7.1 What changes

Over time, the species mix in the forest may shift slightly. A user who uses Claude heavily may have a forest with a slightly different canopy. A user who uses Gemini may have a forest with a slightly different undergrowth. A user who uses all three has a forest that is rich and varied.

The changes are slow, subtle, and never declared. The user may never consciously notice. The forest is the user's forest. It is a quiet record of the AI systems the user has spent time with.

### 7.2 What does not change

- The forest's *health* does not change with provider use
- The forest's *mood* does not change with provider use
- No provider is associated with sickness, decay, or punishment
- No provider is associated with growth, success, or reward
- Provider presence is a *flora* difference, not a *quality* difference

This is critical. The companion does not say "you use too much Claude" or "you've discovered Gemini." It simply is shaped, gently, by the user's life.

---

## 8. Cumulative Presence (Continuity)

The forest remembers you. This is part of the design pillar's commitment to gentle continuity, not invasive tracking.

### 8.1 What is remembered

- The general shape of your forest (canopy density, species mix, time-of-day alignment)
- The biome shifts from provider presence
- A short window of recent activity for visual coherence (the forest doesn't reset every session)

### 8.2 What is not remembered

- Specific conversations
- Specific estimates
- Specific inputs or outputs
- Any data that would allow reconstruction of user activity

The forest's state is a *visual fingerprint*, not a *data log*. It is the equivalent of a plant leaning toward a window — observable, real, but not a record of what the plant "saw."

### 8.3 How persistence works

Forest state is stored locally in IndexedDB. It is not synced (v1). When the user clears browser data, the forest resets. When the user uninstalls, the forest is gone. The forest belongs to the device, not to the user across devices (yet).

This is by design. Continuity is a local promise, not a global one.

---

## 9. Confidence Signaling

The companion shows confidence honestly. The user should be able to feel the difference between a confident estimate and a humble one.

### 9.1 Visible confidence

When a line is revealed, the line's framing reflects the estimate's confidence:

- **High confidence** — the line states the estimate plainly, with a specific comparison
- **Medium confidence** — the line uses softer language ("roughly," "about," "in the range of")
- **Low confidence** — the line is more cautious ("somewhere between X and Y," "we don't have good data on this")
- **Unknown** — no line is shown. The forest is unchanged. The absence is the message.

The user should never be misled about precision. A confident-sounding line for a low-confidence estimate is a failure of the design.

### 9.2 Companion texture

Subtle companion-level signals reinforce the estimate's confidence without breaking the witness metaphor:

- A **high-confidence** estimate emerges on a clear, steady night — the moon is full, the air is still
- A **low-confidence** estimate emerges through mist or partial cloud cover — the scene is less certain
- An **unknown** estimate means the scene never changes at all

These are texture, not judgment. The scene is what it is. The estimate rides on it.

### 9.3 The "tilde" principle (research-data confidence)

When the underlying model detection is uncertain, the companion's reflection is *less specific*. The forest does not show a specific biome shift for "maybe Claude, maybe something else." It stays closer to its general state. The user reads this as "we're not sure" without being told.

This is the *visible* form of the tilde. The tilde is in the scene, not in the text.

---

## 10. Voice

The companion rarely speaks. When it does, it speaks in one line. When the user wants more, the line is clickable, and more appears — but the "more" is no longer the companion speaking. It is the methodology page, the research DB, the citations. The companion's voice is one sentence, plain, observational, humble.

The companion's voice is:

- **Plain** — no jargon, no acronyms, no "kWh"
- **Observational** — "this conversation used about..." not "you used..."
- **Humble** — "estimated," "roughly," "we think," "in the range of"
- **Quiet** — never exclamatory, never urgent
- **Specific when confident, vague when not** — the language matches the certainty

The companion never says "Welcome to Forest." The companion never says "Click here to learn more." The companion never says "Oops, something went wrong." If something goes wrong, the forest continues unchanged. The absence of speech *is* the signal.

The voice applies only to the revealed line. The forest itself is silent.

---

## 11. Hard Rules (re-stated from ARCHITECTURE.md, applied to design)

These rules are not negotiable. Any design proposal that violates them is rejected.

1. **One forest. Never multiple widgets.** No dashboards, no floating cards, no sidebars, no statistics windows. Everything from the same companion.
2. **The forest never punishes.** No sickness, no decay, no leaf-loss tied to usage.
3. **The forest never celebrates.** No growth tied to "good" behavior, no achievements, no streaks.
4. **The forest never judges.** No moral scoring, no "good AI" / "bad AI" framing, no provider preference.
5. **The forest is alive, not animated.** It moves because it is alive, not because the user did something.
6. **The forest is silent by default.** Speech is rare, one line, plain.
7. **The forest is honest.** Confidence is shown. Uncertainty is shown. Absence of estimate is the message.
8. **The forest respects the user.** Reduced motion is honored. Screen readers receive text. Color is never the only signal.

---

## 12. Accessibility

The companion must be usable by everyone, including users who never see it.

### 12.1 Reduced motion

Already covered in §4.3. Static companion state when `prefers-reduced-motion: reduce` is set.

### 12.2 Screen readers

- The companion has a hidden, screen-reader-only text region that announces revealed observations
- The forest scene has an `aria-hidden="true"` to prevent screen readers from describing it
- The companion is focusable; focusing it reveals the most recent observation in text
- A keyboard shortcut can be configured to repeat the most recent observation (deferred to product spec)

### 12.3 Color independence

Color is never the only signal. Time of day, weather, confidence — all are conveyed through composition, motion (when allowed), and text, not through color alone.

### 12.4 Contrast and sizing

The companion's text line meets WCAG AA contrast in all time-of-day palettes. Font sizes follow the host page's body size by default; users can adjust via browser zoom.

### 12.5 Quiet by default

The companion does not produce sound. It does not trigger notifications. It does not move the user's focus. It is a quiet presence.

---

## 13. Performance Budget

The companion is always on. It cannot degrade the host AI experience. The performance budget is tight.

| Resource | Budget |
|----------|--------|
| CPU (idle) | < 1% on a modern laptop |
| CPU (active conversation) | < 3% |
| Memory | < 30 MB |
| Network | 0 bytes during normal use |
| Battery impact | Negligible |
| Frame rate | 60fps when motion is enabled, with graceful degradation |

The companion uses:

- Web Animations API (GPU-accelerated, paused when offscreen)
- Shadow DOM (no host page CSS or layout reflow)
- Throttled animation frame (15–30fps is acceptable; the slow rhythm hides this)
- No continuous timers; animations are event-driven
- IntersectionObserver to pause when not visible

If performance is ever in doubt, the companion reduces motion first, then reduces depth, then reduces detail. It never reduces trust.

---

## 14. Implementation Principles

The companion is implemented as:

- A **Web Component** (`<forest-companion>`) for reusability across surfaces
- A **Shadow DOM** for isolation from host page CSS
- **Web Animations API** for performance and reduced-motion control
- **CSS variables** for theming (time of day, palette, density)
- **No CSS framework** — vanilla CSS, hand-tuned, file size measured in KB

The component receives `Observation` objects as properties. It does not know about lenses, dimensions, or the research DB. It is a pure renderer of observations into the scene.

The component is the *only* presentation surface in Forest. There is no other UI. The architecture is committed to this.

---

## 15. Visual References (for exploration)

The following are *not* visual targets — they are starting points for the design exploration that will produce the actual visual language. The final design will not look like any of these; it will be its own thing. But these are useful reference points for tone.

**Tone references** (the *feeling*, not the look):

- Studio Ghibli background paintings — the way Hayao Miyazaki's backgrounds feel like real places with their own weather
- A real window onto a real garden at night — the feeling of looking out from inside
- The default macOS desktop photo of a hillside at dusk — calm, present, not asking for attention
- The "Do Not Disturb" focus mode aesthetic on Apple devices — the restfulness
- A small bonsai tree on a desk — alive, slow, watched occasionally

**What to avoid** (visual languages that would break the design):

- Cartoon mascots with eyes
- Animated emoji
- Reactive characters (companions that "look at" the user)
- Notification badges
- Progress bars
- Streaks, scores, achievements
- Bright primary colors used for emphasis
- Bouncy, elastic motion
- Sound effects of any kind

The design is more "haiku" than "headline." Restraint is the entire point.

---

## 16. What This Document Does Not Specify (yet)

These are deliberately left for design exploration after the spec is approved:

- The exact flora mix for each provider's biome shift
- The exact palette values for each time-of-day
- The exact line-emerge mechanism (leaf, firefly, wisp, moon)
- The exact layered composition (foreground / midground / background specifics)
- The exact everyday-comparison library (which comparisons for which estimate ranges)

These are the design decisions that turn this spec into a real product. They are the next round of work, after this document is approved. None of them violate the hard rules in §11.

---

## 17. Acceptance Criteria for the Companion

The companion is considered well-designed when:

1. A user can sit beside the companion for an hour without feeling it ask for attention
2. A user notices the companion is alive without being told
3. A user feels the moment of revelation as quiet, not loud
4. A user can read the methodology without leaving the scene
5. A user with `prefers-reduced-motion: reduce` feels the companion is the same forest, just still
6. A user with a screen reader receives the same information as a sighted user
7. The companion never makes the user feel guilty, judged, or scored
8. The companion never makes the user feel proud, accomplished, or celebrated
9. The companion can be the only UI element of Forest and still feel complete
10. The companion is something a designer would be proud of in five years

If any of these fail, the companion is not done.

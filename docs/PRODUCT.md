# Forest Product

> How Forest feels, behaves, and evolves.

This is the product pillar of Forest. It describes what a user experiences. The companion's design is in `COMPANION-DESIGN.md`. The research methodology is in `RESEARCH-METHODOLOGY.md`. The engineering architecture is in `ARCHITECTURE.md`. All four are interdependent.

**Design, research, and engineering evolve together. None ships ahead of the others.**

---

## 0. The Product Is the Extension

Forest is a **browser companion that quietly helps you understand the hidden side of AI**.

That is the user-facing description. It is the line that should be on the website, the Chrome Web Store listing, the press kit, the README, and the elevator pitch. Everything else in this document serves this sentence.

The first product — the MVP, what we ship first — is a Chrome extension that lives in a corner of the page on AI websites like ChatGPT, Claude, and Gemini. It detects the platform, detects the model when possible, estimates one dimension of the hidden cost (environmental impact, in v1), and shows the companion. It works completely locally. It does not require an account. It does not collect data.

Forest is a *product ecosystem* in the long run. The brand may extend to desktop companions, IDE integrations, an API, an enterprise tier, and the research database itself. But those are future possibilities, not current framing. The user does not hear about them. The user sees one thing: a browser extension that helps them understand what just happened.

The strategic long-term goal — internal, never user-facing — is to become the standard way people understand what is happening behind every AI interaction. The way Grammarly means writing help, the way Raycast means launcher, the way uBlock means ad blocking. The category Forest wants to own is *AI transparency*. Environmental impact is simply the first dimension Forest explains.

The user never hears that strategy. The user only sees the extension.

---

## 1. The Product in One Paragraph

Forest is a small living companion that lives in a corner of your browser. It quietly witnesses your AI conversations and, when a response arrives, reveals a single line of plain language about one aspect of what just happened — the environmental cost, in v1. It does not score you. It does not judge you. It does not try to change how you use AI. It simply makes the invisible visible, the way a window makes weather visible. You can ignore it. You can watch it. You can return to it tomorrow and find it the same place, slightly changed by the time you spent there.

That is the entire product.

---

## 2. Who Forest Is For

Forest is for anyone who uses AI and wants to understand what their use costs. Not in the sense of "I should use less" — in the sense of "I want to know what this is."

That includes:

- **The curious** — people who use ChatGPT or Claude and wonder what an actual conversation costs in real resources
- **The thoughtful** — people who care about climate and want to make informed choices
- **The professional** — researchers, writers, developers, designers who use AI heavily and want quiet awareness
- **The skeptic** — people who want the numbers to be honest, not performative

It is not for people who want a productivity dashboard. It is not for people who want to be told they're using AI wrong. It is not for people who want to be congratulated for using AI well.

---

## 3. What Forest Is Not

- Forest is not a carbon-footprint calculator with a guilt button
- Forest is not a productivity tool
- Forest is not a greenwashed marketing layer for AI companies
- Forest is not a dashboard, a sidebar, a popup, or a notification
- Forest is not gamified, scored, ranked, or streak-tracked
- Forest is not collecting your data, your prompts, or your activity
- Forest is not trying to change your behavior
- Forest is not pretending to know what it cannot know

The list of what Forest is not is longer than the list of what Forest is. This is by design. The product is defined as much by what it refuses to do as by what it does.

---

## 4. The User Experience, From First Install to a Year Later

### 4.1 The first 30 seconds

The user installs Forest. They open ChatGPT (or Claude, or Gemini). A small forest appears — bottom right, subtle, almost easy to miss. The trees are layered. There's a soft sky. Maybe a moon. Maybe daylight. The forest is doing something — a leaf drifting, a slow breath — but the user might not notice yet.

The user types a question. The AI responds. After a moment, a single line appears in the scene:

> *"Estimated impact: Enough energy to power an LED bulb for 18 minutes."*

The line fades. The forest continues.

The user might not even see it. That's fine. Forest is not in a hurry. The user is not required to engage.

### 4.2 The first hour

The user uses AI a few more times. Each time, the forest does almost the same thing. The line appears, holds, fades. The forest breathes. The user starts to notice the forest is *there* — not demanding attention, just present.

The user might click on the line once. They see a small panel: the methodology version, the confidence level, a link to the full methodology page. The panel closes. The forest is back.

The user closes the browser. Opens it the next day. The forest is still there. Slightly different — the time-of-day palette has shifted. The biome is the same (the user has only used one AI so far). The forest is the same place. The user is visiting.

### 4.3 The first day

The user uses multiple AIs across the day. ChatGPT for a work question, Claude for writing, Gemini for an image brief. Each time, the forest reveals. Each line is a slightly different shape — not because the number is different, but because the *flora* the line emerges from is different. The user starts to feel, without being told, that the forest is being shaped by what they do.

By the end of the day, the forest is unmistakably theirs. Not branded. Not labeled. Just shaped.

### 4.4 The first month

The user has a relationship with the forest. They know its rhythms. They know that midnight conversations look different from morning ones. They know that a long thinking-mode session is reflected in a longer, more patient reveal. They know that when confidence is low, the scene is mistier, and the line is more cautious.

The user has never seen a dashboard. They have never seen a "weekly impact" email. They have never been told they are doing well or poorly. They have only ever seen: a forest, a line, a methodology link if they want it.

The user is starting to feel the *invisible made visible* — not as data, but as a place they know.

### 4.5 The first year

The user comes back to Forest after a long break. Maybe they uninstalled and reinstalled. Maybe they cleared their data. The forest is fresh. The user starts the cycle again.

Or maybe the user kept Forest installed. After a year, the forest is rich. The biome is layered. The seasons have cycled dozens of times. The midnight scene has been seen many times. The morning scene, more. The dusk scene, less. The forest is a real place, with weather and history, that the user has been visiting.

The user has never seen a number that wasn't a range. They have never seen a confidence higher than the data supported. They have never been told what to do. They have only ever been *shown* what is, with humility.

This is the relationship Forest is designed to create. Not a tool relationship. A *place* relationship. The kind you have with a window in your house, or a tree outside your window, or a familiar stretch of road.

---

## 5. The Trust Story

Trust is the only durable asset Forest has. Without trust, the product is decoration.

The trust story is told through five commitments, visible in every aspect of the product:

### 5.1 Honesty over impression

Every number Forest shows is a range, with a confidence. The methodology version is one click away. The sources are two clicks away. The math is reproducible.

Forest never says "X is your carbon footprint." Forest says "estimated, in the range of X to Y, with Z confidence, based on methodology v0.1.0." This is the only honest way to speak.

### 5.2 No data leaves the device

Forest does not collect telemetry. Forest does not phone home. Forest does not store anything about you on a server. The research database ships with the extension. The forest state lives in your browser. There is nothing to leak, because there is nothing stored.

When you want to read the methodology, the methodology page is public on the web. But that's *you* visiting a website, not Forest sending your data anywhere.

### 5.3 No account, no login, no tracking

There is no Forest account. There is no login. There is no "sign up to unlock more." The product is the same for everyone, because it doesn't know who you are.

### 5.4 No judgment, no scoring, no nudging

Forest does not score you. Forest does not say you are doing well or poorly. Forest does not suggest you use less or differently. Forest shows you what is. You decide what to do with the information.

This is critical to the trust story. The moment Forest tries to optimize your behavior, it becomes a behavior-modification tool, and the data is in service of that. Forest is not in service of that. Forest is in service of awareness.

### 5.5 The research is public, versioned, and reproducible

The research methodology is a public artifact. Every estimate Forest produces is reproducible from the public data. If a Forest estimate is wrong, the community can show how. If a provider publishes new data, the research DB is updated. If the methodology is flawed, the methodology page says so.

This is the academic standard, applied to a consumer product. It is unusual. It is also the only way to be credible.

---

## 6. The Voice of Forest

Forest's voice is its single line. When the line appears, it is:

- **Plain** — no jargon
- **Observational** — not "you used," but "this conversation used"
- **Humble** — "estimated," "roughly," "in the range of"
- **Quiet** — never exclamatory
- **Specific when confident, vague when not** — language matches certainty

Forest does not speak in marketing copy. Forest does not speak in technical documentation. Forest speaks in the voice of a careful observer who is telling you what they noticed, with appropriate humility about how much they can know.

When the user wants more, the line is a doorway, not a wall. The user clicks and finds: the methodology version, the confidence, the sources, the math. The companion retreats; the user has stepped into the methodology page. The companion is patient. It will be there when the user comes back.

---

## 7. What the User Never Sees

There is a long list of things the user never sees, and most of them are why the product works.

- The user never sees a notification
- The user never sees a popup
- The user never sees a "weekly impact" email
- The user never sees a "you've used X% more" comparison
- The user never sees a streak counter
- The user never sees a "share your impact" button
- The user never sees an upsell
- The user never sees a "give us feedback" modal
- The user never sees a "we use cookies" banner (Forest doesn't use cookies)
- The user never sees a "rate us" prompt
- The user never sees a "Forest has been updated" notification
- The user never sees a "data has been collected" disclosure (because no data has been collected)
- The user never sees the term "lens" or "dimension" or any internal jargon
- The user never sees a number that doesn't have a confidence

This is the design's discipline. The product is the negative space as much as the positive space.

---

## 8. The Principles in Action

The product principles from the VISION, applied as user experience:

| Principle | What it means in the product |
|-----------|------------------------------|
| **Humility** | The line is observational, not authoritative. Confidence is shown. Unknown is shown as unknown. |
| **Awareness over guilt** | The line describes the world, not the user. There is no "you should" anywhere in the product. |
| **Transparency over assumptions** | Every estimate is one click from its methodology. The methodology is one click from its sources. |
| **Simplicity over complexity** | The product is a forest, a line, and a methodology link. Nothing else. |
| **Beautiful experiences over distracting interfaces** | The forest is designed to be looked at occasionally and ignored often. It rewards attention without demanding it. |
| **Research-driven insights** | The research is the foundation of the product. It is not a marketing surface; it is the trust story. |
| **Respect for user privacy** | No data is collected. There is nothing to protect, because there is nothing stored. |

---

## 9. If Forest Grows Beyond the Extension

The browser extension is the first product. It is the only product today. If Forest ever grows into something larger — a desktop companion, an IDE integration, an API, an enterprise tier, a self-hosted research database — the principles in this document do not change. The companion is still a companion. The witness is still a witness. The trust story still holds. The hard rules in the constitution still apply.

But this section is forward-conditional, not current. The user does not see a roadmap. The user sees the extension. If we earn the right to grow, we grow without betraying the principles that made Forest worth using in the first place.

Until then, the product is the extension. Everything else is a possibility held quietly in the architecture, not a promise made to the user.

---

## 10. The Acceptance Criteria for the Product

The product is considered well-designed when:

1. A first-time user understands the product within 30 seconds of seeing a revealed line
2. A regular user can describe what Forest does in one sentence
3. A skeptic can read the methodology and find it honest
4. A user with `prefers-reduced-motion: reduce` has the same experience as a user without
5. A user with a screen reader has the same experience as a sighted user
6. A user can be told "Forest collects no data" and believe it (because it's true)
7. A user returning after a week feels the forest is the same place
8. A user returning after a year, with data cleared, can install Forest again and find it the same product
9. A user never has to learn anything to use Forest
10. A user can be told "this is open source" and verify it

If any of these fail, the product is not done.

---

## 11. The North Star (one more time)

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

If the product does not feel like this, the product is not done.

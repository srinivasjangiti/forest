# Forest Motion Language

> Why things move. The third document of the constitution, after the manifesto and the design language.

---

## Why Motion Is Sacred

Most products use animation to draw attention. Forest uses movement to express reality.

Nothing in Forest moves because it looks cool. Everything in Forest moves because something in the world changed. The motion is the truth. The motion is the place.

A leaf does not fall because falling is delightful. A leaf falls because autumn is here. The breath does not expand because expansion is beautiful. The breath expands because the forest is alive.

This is the difference between animation and movement. Animation is performance. Movement is presence. The first asks to be watched. The second does not need you.

---

## The Seven Causes of Movement

Movement in Forest has exactly seven causes. No other cause is permitted. This is the entire list. Every motion in the companion must trace back to one of these.

### 1. Wind

The air is moving. Branches bend. Leaves drift. Grasses sway. The wind is invisible; the motion is the wind.

Driven by: an invisible wind model with its own slow variation. The wind has gusts and lulls. It is not constant. It has nothing to do with the user.

### 2. Rain

It is raining. Droplets fall. Puddles form. The world is wet.

Driven by: a weather state. Optional. Not every ecosystem has rain. When present, it is persistent and unhurried — never a sudden downpour, never a sudden stop. The rain has its own duration.

### 3. Light

The light is changing. Shadows shift. The sky brightens. The moon rises. The forest is illuminated differently at different times.

Driven by: the time of day. The light is a function of the clock, not of user activity. A user who opens Forest at 6am sees a dawn forest; at noon, a high-sun forest; at midnight, a moonlit forest.

### 4. Night

The day is ending. The sky darkens. Stars appear. The world quiets.

Driven by: the time of day. A continuous, slow transition from day to night and back, taking hours in real time. Not a switch. The night is not a state; it is a process.

### 5. AI Activity

The user is using AI. The forest notices. The scene is subtly more attentive.

Driven by: a conversation is in progress. The forest's breath quickens almost imperceptibly. The drift is slightly more energetic. A line is about to emerge. The change is felt, not announced. When the conversation ends, the forest returns to its resting rhythm over several minutes.

### 6. Time

The clock is moving. The shadows lengthen. The light changes color. The seasons begin to turn.

Driven by: the actual time, in the actual world. Every frame, the world is slightly later than the last frame. This is the slowest cause of motion. It is the reason a forest you visit every day looks different from the one you visited a month ago.

### 7. Seasons

The year is cycling. Flora changes. Colors shift. The biome transforms. A long arc of change that takes place over weeks, not seconds.

Driven by: the calendar. A continuous, slow, year-long process. The forest you visit in spring is not the forest you visit in autumn. Neither is wrong. Neither is better. They are the same place at different times of the year.

---

## What Does Not Cause Movement

These are the things that do not cause movement in Forest. Listed explicitly so they can never creep in.

- User clicks
- User hovers
- User input of any kind
- Notifications
- "Loading" states
- Badges appearing
- Achievement unlocks
- Streak counters ticking
- Engagement metrics
- "Welcome" animations
- "Goodbye" animations
- Animations that perform

The forest does not react to the user. The forest is not waiting for the user. The forest has its own life. The user is a guest.

This is the deepest cut in the motion language. It is the difference between a companion that *witnesses* and a companion that *performs*. Forest witnesses. The forest's motion is its own.

---

## Speed and Rhythm

Speed is the most powerful signal Forest has. Get the speed right and the personality is established. Get it wrong and the forest becomes a graphic.

### The default rhythm

The default rhythm is **slow**. The reference points:

- Full breath cycle: 8 to 15 seconds
- Leaf drifting across the scene: 20 to 40 seconds
- Branch sway cycle: 6 to 10 seconds
- Falling element (a leaf, a petal): several minutes, occasionally
- Season transition: weeks

These are the tempos. The forest is unhurried. The forest does not rush.

### AI activity

When AI activity is detected, the rhythm shifts slightly faster. The breath quickens to 6 to 10 seconds. The drift is slightly more energetic. The change is felt, not announced. The forest is *attentive*, not excited.

When AI activity ends, the forest returns to its resting rhythm over several minutes. The slow return is important; an instant snap back to slow would feel mechanical.

### Idle

The slowest rhythm of all. The forest at rest is almost still. Breath is at the slow end. Drift is barely perceptible. The forest is patient. The forest is content.

### The forbidden speeds

- Fast: never. There is no "fast" in Forest. The fastest motion is still gentle.
- Excited: never. There is no excitement in Forest. AI activity is *attentive*, not excited.
- Urgent: never. There is no urgency in Forest. Nothing in the companion is racing the user.

Speed is the most powerful signal. Slow means calm. Slightly faster means attentive. Nothing else. There is no signal for "excited" or "urgent" because the forest is never either.

---

## The Moment of Revelation

When a dimension of an AI interaction is revealed — a single line of plain language about the environmental cost, in v1 — the line emerges from the scene. Not above it. Not beside it. *From* it.

The exact mechanism is a design choice (a leaf unfurls, a firefly lands, a wisp rises, the moon brightens, the morning mist parts). The principle is fixed: the text belongs to the scene, not to the UI chrome. The text is part of the forest for a moment. Then it fades, and the forest is the forest again.

The emergence is not a notification. It is not a popup. It is not a banner. It is the forest, doing what the forest does, and the text is part of what the forest is doing for a moment.

The line fades after 4 to 8 seconds, depending on length. The forest does not have a "close" button because the forest is not a popup. The text was there; now it isn't. The forest continues.

If the user wants the line again, they hover or click. The companion holds recent observations quietly. There is no log surfaced in the companion itself.

---

## Reduced Motion

`prefers-reduced-motion: reduce` is fully respected. This is non-negotiable.

When the user prefers reduced motion:

- The breath becomes a static state (no oscillation)
- Drift is removed
- Sway is removed
- Falling is removed
- Emerging becomes a simple fade

The forest still feels alive through its layered depth, ambient light, and time-of-day palette. But it does not move. A still forest is still a forest. The user with reduced-motion preferences gets the same place, just quieter.

This is the minimum. The user gets the same Forest, with motion removed, in the spirit of respect for the user. The forest is patient with everyone, including the user who needs stillness.

---

## Performance

Motion must be cheap. The forest is always on. It cannot degrade the host experience. The performance budget is a hard constraint, not a guideline.

The motion uses:

- **Web Animations API** — GPU-accelerated, declarative, pauseable
- **Shadow DOM** — no host page CSS or layout reflow
- **Throttled frame rates** — 15 to 30 fps is acceptable; the slow rhythm hides this
- **IntersectionObserver** — pause when not visible
- **Event-driven animation** — no continuous timers when not needed
- **Visibility API** — pause when the tab is hidden

If performance is ever in doubt, the motion reduces first, then the depth, then the detail. The motion never reduces trust. A still forest is still Forest; a laggy forest is not.

---

## What This Document Does

This is the third document of the constitution. The manifesto states the philosophy. The design language states the emotional rules. This document states the physics — what is allowed to move, why, and at what speed.

The companion design spec (`COMPANION-DESIGN.md`) is the implementation of this document. The visual exploration that follows the freeze is the execution of both. The motion language is the law; the animation is the craft.

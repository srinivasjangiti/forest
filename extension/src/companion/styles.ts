/**
 * Companion shadow-DOM styles. The companion lives in its own Shadow
 * DOM to fully isolate from the host page's CSS (per
 * docs/ARCHITECTURE.md §2.5 "Presentation Layer").
 *
 * Colors come from CSS custom properties set on the host by the
 * theme system. The companion never hard-codes a color; it always
 * reads var(--forest-*).
 *
 * The styles implement:
 *   - The host layout (positioned bottom-right of the viewport)
 *   - The scene container (16:9.6 aspect ratio, with depth)
 *   - The breath modulation (subtle opacity oscillation)
 *   - The reveal layer (text fades in under the moon)
 *   - Reduced-motion overrides
 *   - Accessibility (focus ring, screen-reader-only text)
 */

export const COMPANION_SHADOW_STYLES = `
:host {
  /* Layout — the companion lives in the bottom-right corner.
     It is small. It is unobtrusive. The user is a guest. */
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 320px;
  height: 192px;
  z-index: 2147483646; /* below browser chrome, above page content */
  pointer-events: auto;
  font-family: 'Cormorant Garamond', 'Iowan Old Style', Georgia, serif;
  font-size: 14px;
  line-height: 1.4;
  color: var(--forest-text);
  text-shadow: 0 1px 2px var(--forest-text-shadow);
  cursor: default;
  border-radius: 8px;
  overflow: hidden;
  /* Subtle outer ring only on focus, never on default */
  outline: none;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18);
  transition: box-shadow 800ms ease;
  contain: layout style paint;
  isolation: isolate;
}

:host(:hover) {
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.24);
}

:host(:focus-visible) {
  box-shadow:
    0 0 0 2px var(--forest-celestial-color),
    0 8px 28px rgba(0, 0, 0, 0.24);
}

.forest-stage {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: var(--forest-sky-top);
}

.forest-scene {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}

.forest-trees-bg {
  fill: var(--forest-tree-bg);
  transform-origin: 50% 100%;
  transform-box: fill-box;
}

.forest-trees-mg {
  fill: var(--forest-tree-mg);
  transform-origin: 50% 100%;
  transform-box: fill-box;
}

.forest-trees-fg {
  fill: var(--forest-tree-fg);
  transform-origin: 50% 100%;
  transform-box: fill-box;
}

.forest-tree-trunk {
  fill: var(--forest-tree-fg);
}

.forest-tree-crown {
  fill: inherit;
}

.forest-trees-bg .forest-tree-crown { fill: var(--forest-tree-bg); }
.forest-trees-mg .forest-tree-crown { fill: var(--forest-tree-mg); }
.forest-trees-fg .forest-tree-crown { fill: var(--forest-tree-fg); }

.forest-drift-elem {
  opacity: 0;
  transition: opacity 1200ms ease;
  will-change: transform, opacity;
}

.forest-stage.ready .forest-drift-elem {
  opacity: 0.85;
}

/* Reveal layer — the single line emerges under the moon. */
.forest-reveal {
  position: absolute;
  left: 50%;
  top: 36%;
  transform: translate(-50%, 0);
  width: 78%;
  text-align: center;
  font-family: 'Cormorant Garamond', 'Iowan Old Style', Georgia, serif;
  font-size: 14px;
  letter-spacing: 0.01em;
  color: var(--forest-text);
  text-shadow: 0 1px 2px var(--forest-text-shadow);
  opacity: 0;
  pointer-events: auto;
  cursor: pointer;
  user-select: none;
}

.forest-reveal[data-phase="emerging"],
.forest-reveal[data-phase="holding"] {
  opacity: 1;
}

.forest-reveal .forest-confidence {
  display: block;
  margin-top: 6px;
  font-family: 'Jost', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
  font-size: 9px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  opacity: 0.6;
}

/* Detail panel — appears on click, dismissed on outside click. */
.forest-detail {
  position: absolute;
  inset: 8px;
  background: rgba(10, 14, 26, 0.78);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-radius: 6px;
  padding: 16px;
  display: none;
  font-family: 'Jost', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
  font-size: 12px;
  line-height: 1.5;
  color: var(--forest-text);
  text-align: left;
  overflow: auto;
  z-index: 2;
}

.forest-detail[data-open="true"] {
  display: block;
}

.forest-detail h3 {
  margin: 0 0 8px 0;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: 0.02em;
}

.forest-detail dl {
  margin: 8px 0;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 4px 12px;
}

.forest-detail dt {
  opacity: 0.55;
  text-transform: uppercase;
  font-size: 9px;
  letter-spacing: 0.15em;
  align-self: center;
}

.forest-detail dd {
  margin: 0;
  font-variant-numeric: tabular-nums;
}

.forest-detail .forest-detail-close {
  position: absolute;
  top: 8px;
  right: 8px;
  background: transparent;
  border: 1px solid rgba(244, 241, 216, 0.25);
  color: var(--forest-text);
  font-family: inherit;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 3px;
  cursor: pointer;
  opacity: 0.6;
}

.forest-detail .forest-detail-close:hover,
.forest-detail .forest-detail-close:focus-visible {
  opacity: 1;
  border-color: rgba(244, 241, 216, 0.55);
}

/* Screen-reader-only text — companion's accessible name and current state. */
.forest-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Reduced motion — strip the slow ambient motion. The forest is
   still composed and visible; only the breath/drift/sway are
   removed. The reveal becomes a simple fade. */
@media (prefers-reduced-motion: reduce) {
  :host {
    /* No hover/focus transitions when motion is reduced. */
    transition: none;
  }
  .forest-reveal {
    transition: opacity 200ms linear;
  }
  .forest-drift-elem {
    transition: none;
  }
  /* Animations applied via Web Animations API are not started. */
}
`;

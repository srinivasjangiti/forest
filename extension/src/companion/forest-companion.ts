/**
 * <forest-companion> — the entire user-facing surface of Forest.
 *
 * Per the constitution: one forest, never multiple widgets. The
 * companion is the only UI. It is a self-contained custom element
 * with a shadow root. The host page cannot affect its styles; the
 * companion cannot affect the host page.
 *
 * Responsibilities:
 *   - Render the scene (SVG)
 *   - Apply the time-of-day palette via CSS custom properties
 *   - Drive the breath, drift, sway motion (when motion is allowed)
 *   - Reveal an observation as a single line emerging from the scene
 *   - Show a detail panel on click
 *   - Honor prefers-reduced-motion
 *   - Be accessible: focusable, screen-reader announcements
 *
 * What this component does NOT do (in M1):
 *   - Detect AI platforms (M2)
 *   - Read the research DB (M3)
 *   - Send telemetry (never)
 */

import type { CompanionMode, EcosystemSlug, Observation, TimeOfDay } from '../data/types.js';
import { paletteForEcosystem } from '../theme/ecosystem.js';
import { applyPalette } from '../theme/apply.js';
import { timeOfDayNow } from '../theme/time-of-day.js';
import { prefersReducedMotion } from '../util/prefers-reduced-motion.js';
import { WindModel, type Wind } from '../util/wind.js';
import { breathPeriodMs, breathValue } from '../motion/breath.js';
import { FOREST_DRIFTS, driftOffset } from '../motion/drift.js';
import { swayRotation } from '../motion/sway.js';
import {
  emergeEasing,
  emergeProgress,
  fadeEasing,
} from '../motion/emerge.js';
import { renderSceneSvg, SCENE_VIEWBOX } from './scene.js';
import { COMPANION_SHADOW_STYLES } from './styles.js';

const COMPANION_TAG = 'forest-companion';

export class ForestCompanion extends HTMLElement {
  private shadow: ShadowRoot;
  private stageEl: HTMLElement | null = null;
  private revealEl: HTMLElement | null = null;
  private detailEl: HTMLElement | null = null;
  private srLiveEl: HTMLElement | null = null;
  private driftElems: (SVGCircleElement | SVGEllipseElement)[] = [];
  private treeBgChildren: SVGGElement[] = [];
  private treeMgChildren: SVGGElement[] = [];
  private treeFgChildren: SVGGElement[] = [];

  private mode: CompanionMode = 'idle';
  private ecosystemSlug: EcosystemSlug = 'forest';
  private timeOfDay: TimeOfDay = timeOfDayNow();
  private wind: WindModel = new WindModel();
  private rafHandle: number | null = null;
  private lastWind: Wind = { value: 0, trend: 0 };
  private revealStartMs: number | null = null;
  private currentObservation: Observation | null = null;
  private reducedMotion: boolean;

  static get observedAttributes(): string[] {
    return ['ecosystem', 'time-of-day'];
  }

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });
    this.reducedMotion = prefersReducedMotion();
  }

  connectedCallback(): void {
    this.render();
    this.start();
    this.addEventListener('click', this.onClick);
    this.addEventListener('keydown', this.onKeydown);
  }

  disconnectedCallback(): void {
    this.stop();
    this.removeEventListener('click', this.onClick);
    this.removeEventListener('keydown', this.onKeydown);
  }

  attributeChangedCallback(name: string, _old: string | null, value: string | null): void {
    if (name === 'ecosystem' && value) {
      this.ecosystemSlug = value as EcosystemSlug;
      this.applyTheme();
    } else if (name === 'time-of-day' && value) {
      this.timeOfDay = value as TimeOfDay;
      this.applyTheme();
    }
  }

  // ─────────────────────────────────────────────────────────────────────────
  // Public API
  // ─────────────────────────────────────────────────────────────────────────

  /**
   * Reveal an observation. The companion enters 'revealing' mode,
   * displays the headline, and fades it out after the hold duration.
   * If another observation is revealed while one is in progress, it
   * replaces it (the older one fades, the new one emerges).
   */
  reveal(observation: Observation): void {
    this.currentObservation = observation;
    this.revealStartMs = performance.now();
    this.mode = 'revealing';
    this.updateReveal();
    this.announce(observation);
  }

  /**
   * Enter 'attentive' mode (a conversation is in progress). The breath
   * quickens. Used by the M2 collector.
   */
  setAttentive(): void {
    if (this.mode !== 'revealing') {
      this.mode = 'attentive';
    }
  }

  /**
   * Return to idle. The breath slows back to the default.
   */
  setIdle(): void {
    if (this.mode !== 'revealing') {
      this.mode = 'idle';
    }
  }

  // ─────────────────────────────────────────────────────────────────────────
  // Render — set up the shadow DOM once
  // ─────────────────────────────────────────────────────────────────────────

  private render(): void {
    this.shadow.innerHTML = '';

    const style = document.createElement('style');
    style.textContent = COMPANION_SHADOW_STYLES;
    this.shadow.appendChild(style);

    const stage = document.createElement('div');
    stage.className = 'forest-stage';
    stage.innerHTML = renderSceneSvg();
    this.shadow.appendChild(stage);
    this.stageEl = stage;

    const reveal = document.createElement('div');
    reveal.className = 'forest-reveal';
    reveal.setAttribute('role', 'status');
    reveal.setAttribute('aria-live', 'polite');
    reveal.tabIndex = 0;
    this.shadow.appendChild(reveal);
    this.revealEl = reveal;

    const detail = document.createElement('div');
    detail.className = 'forest-detail';
    detail.setAttribute('role', 'dialog');
    detail.setAttribute('aria-modal', 'false');
    detail.setAttribute('aria-label', 'Forest observation details');
    this.shadow.appendChild(detail);
    this.detailEl = detail;

    const sr = document.createElement('div');
    sr.className = 'forest-sr';
    sr.setAttribute('aria-live', 'polite');
    sr.setAttribute('aria-atomic', 'true');
    this.shadow.appendChild(sr);
    this.srLiveEl = sr;

    // Cache references for the motion loop.
    const svg = stage.querySelector('svg');
    this.treeBgChildren = Array.from(svg?.querySelectorAll('.forest-trees-bg .forest-tree') ?? []) as SVGGElement[];
    this.treeMgChildren = Array.from(svg?.querySelectorAll('.forest-trees-mg .forest-tree') ?? []) as SVGGElement[];
    this.treeFgChildren = Array.from(svg?.querySelectorAll('.forest-trees-fg .forest-tree') ?? []) as SVGGElement[];
    this.driftElems = Array.from(svg?.querySelectorAll('.forest-drift-elem') ?? []) as (SVGCircleElement | SVGEllipseElement)[];

    // Apply initial theme, then mark ready (fades in drift elements).
    this.applyTheme();
    requestAnimationFrame(() => stage.classList.add('ready'));
  }

  private applyTheme(): void {
    const palettes = paletteForEcosystem(this.ecosystemSlug);
    // If we have weights, blend; for now, apply the active time-of-day palette.
    applyPalette(this, palettes[this.timeOfDay]);
  }

  // ─────────────────────────────────────────────────────────────────────────
  // Motion loop
  // ─────────────────────────────────────────────────────────────────────────

  private start(): void {
    if (this.rafHandle !== null) return;
    const tick = (now: number) => {
      this.frame(now);
      this.rafHandle = requestAnimationFrame(tick);
    };
    this.rafHandle = requestAnimationFrame(tick);
  }

  private stop(): void {
    if (this.rafHandle !== null) {
      cancelAnimationFrame(this.rafHandle);
      this.rafHandle = null;
    }
  }

  private frame(now: number): void {
    this.lastWind = this.wind.sample(now);

    if (!this.reducedMotion) {
      this.applyBreath(now);
      this.applySway(now);
      this.applyDrift(now);
    }
    this.updateReveal();
  }

  private applyBreath(now: number): void {
    if (!this.stageEl) return;
    const period = breathPeriodMs(this.mode);
    const v = breathValue(now, period); // 0..1
    // Map 0..1 to opacity 0.86..1.0 — subtle.
    const opacity = 0.86 + v * 0.14;
    this.stageEl.style.opacity = opacity.toFixed(3);
  }

  private applySway(now: number): void {
    const groups = [
      { children: this.treeBgChildren, maxDeg: 0.8, gain: 0.6 },
      { children: this.treeMgChildren, maxDeg: 1.4, gain: 0.9 },
      { children: this.treeFgChildren, maxDeg: 2.0, gain: 1.0 },
    ] as const;
    for (const g of groups) {
      g.children.forEach((el, i) => {
        const rot = swayRotation(this.lastWind, { maxRotationDeg: g.maxDeg, gain: g.gain, phase: i * 0.7 }, now);
        el.setAttribute('transform', `translate(${this.treeBaseX(el)} 0) rotate(${rot.toFixed(3)})`);
      });
    }
  }

  private applyDrift(now: number): void {
    const w = SCENE_VIEWBOX.width;
    const h = SCENE_VIEWBOX.height;
    this.driftElems.forEach((el, i) => {
      const cfg = FOREST_DRIFTS[i % FOREST_DRIFTS.length]!;
      const off = driftOffset(now, cfg);
      const x = (w / 2) + off.x;
      const y = (h * 0.35) + off.y;
      el.setAttribute('cx', x.toFixed(1));
      el.setAttribute('cy', y.toFixed(1));
    });
  }

  /**
   * Restore the base x translation for a tree element, which we
   * re-apply on every sway frame so the rotation pivots around the
   * base. The base x is encoded in the element's original transform.
   */
  private treeBaseX(el: SVGGElement): number {
    const t = el.getAttribute('data-base-x');
    if (t) return parseFloat(t);
    const original = el.getAttribute('transform') ?? '';
    const m = original.match(/translate\(([-\d.]+)/);
    const x = m ? parseFloat(m[1]!) : 0;
    el.setAttribute('data-base-x', String(x));
    return x;
  }

  // ─────────────────────────────────────────────────────────────────────────
  // Reveal — the single line emerges from the scene
  // ─────────────────────────────────────────────────────────────────────────

  private updateReveal(): void {
    if (!this.revealEl) return;
    if (this.revealStartMs === null || this.currentObservation === null) {
      this.revealEl.dataset.phase = 'idle';
      this.revealEl.style.opacity = '0';
      this.revealEl.style.transform = 'translate(-50%, 8px)';
      return;
    }
    const { phase, progress } = emergeProgress(this.revealStartMs);
    this.revealEl.dataset.phase = phase;
    if (phase === 'idle' && progress >= 1) {
      this.revealEl.style.opacity = '0';
      this.revealStartMs = null;
      this.currentObservation = null;
      this.mode = 'idle';
      return;
    }
    if (phase === 'emerging') {
      const eased = emergeEasing(progress);
      this.revealEl.style.opacity = String(eased);
      this.revealEl.style.transform = `translate(-50%, ${(1 - eased) * 8}px)`;
      this.revealEl.innerHTML = this.renderRevealContent(this.currentObservation);
    } else if (phase === 'holding') {
      this.revealEl.style.opacity = '1';
      this.revealEl.style.transform = 'translate(-50%, 0)';
    } else if (phase === 'fading') {
      const eased = 1 - fadeEasing(progress);
      this.revealEl.style.opacity = String(eased);
      this.revealEl.style.transform = `translate(-50%, ${fadeEasing(progress) * 4}px)`;
    }
  }

  private renderRevealContent(o: Observation): string {
    const confidence = `<span class="forest-confidence">${o.confidence} confidence</span>`;
    return `${escapeHtml(o.display.headline)}${confidence}`;
  }

  // ─────────────────────────────────────────────────────────────────────────
  // Detail panel
  // ─────────────────────────────────────────────────────────────────────────

  private onClick = (e: Event): void => {
    const target = e.target as Element | null;
    if (!target || !this.detailEl) return;
    // Toggle detail when clicking the reveal line; close on close-button.
    if (target.closest('.forest-detail-close')) {
      this.detailEl.dataset.open = 'false';
      e.stopPropagation();
      return;
    }
    if (target.closest('.forest-reveal') && this.currentObservation) {
      this.openDetail(this.currentObservation);
    }
  };

  private onKeydown = (e: KeyboardEvent): void => {
    if (e.key === 'Escape' && this.detailEl?.dataset.open === 'true') {
      this.detailEl.dataset.open = 'false';
    }
  };

  private openDetail(o: Observation): void {
    if (!this.detailEl) return;
    const closeLabel = 'Close';
    const detail = o.display.detail ?? 'No additional detail available.';
    const researchLine = `Research ${escapeHtml(o.researchVersion)}`;
    const methodologyLine = `Methodology ${escapeHtml(o.methodologyVersion)}`;
    const confidenceLine = `${o.confidence} confidence`;
    const dimensionLine = `Dimension: ${escapeHtml(o.dimension)}`;
    const valueLine = `${o.value.low}–${o.value.high} ${escapeHtml(o.value.unit)} (central ${o.value.central})`;
    this.detailEl.innerHTML = `
      <button class="forest-detail-close" type="button" aria-label="${closeLabel}">${closeLabel}</button>
      <h3>${escapeHtml(o.display.headline)}</h3>
      <p>${escapeHtml(detail)}</p>
      <dl>
        <dt>Range</dt><dd>${escapeHtml(valueLine)}</dd>
        <dt>Dimension</dt><dd>${escapeHtml(dimensionLine)}</dd>
        <dt>Confidence</dt><dd>${escapeHtml(confidenceLine)}</dd>
        <dt>Methodology</dt><dd>${escapeHtml(methodologyLine)}</dd>
        <dt>Research</dt><dd>${escapeHtml(researchLine)}</dd>
      </dl>
    `;
    this.detailEl.dataset.open = 'true';
  }

  // ─────────────────────────────────────────────────────────────────────────
  // Accessibility — screen reader announcements
  // ─────────────────────────────────────────────────────────────────────────

  private announce(o: Observation): void {
    if (!this.srLiveEl) return;
    const txt = `${o.display.headline} (${o.confidence} confidence). ${o.display.detail ?? ''}`;
    // Set, then clear after a short delay, so consecutive identical
    // announcements still trigger the live region.
    this.srLiveEl.textContent = txt;
    setTimeout(() => {
      if (this.srLiveEl) this.srLiveEl.textContent = '';
    }, 1000);
  }
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function defineForestCompanion(): void {
  if (typeof customElements === 'undefined') return;
  if (!customElements.get(COMPANION_TAG)) {
    customElements.define(COMPANION_TAG, ForestCompanion);
  }
}

export const FOREST_COMPANION_TAG = COMPANION_TAG;

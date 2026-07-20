/**
 * Collector interface and the M1 placeholder implementation.
 *
 * Per docs/ARCHITECTURE.md §2.2 "Collection Layer", a collector is a
 * surface-specific observer that emits normalized InteractionEvents.
 * In M1, the only collector is the placeholder one: it listens for a
 * debug keyboard shortcut (Ctrl/Cmd+Shift+F) and emits a synthetic
 * InteractionEvent drawn from the placeholder data.
 *
 * The M1 placeholder is intentionally minimal. In M2, real collectors
 * (one per platform — ChatGPT, Claude, Gemini) replace this. The
 * interface stays.
 *
 * Per the engineering rule "Nothing temporary unless it accelerates
 * learning": the keyboard-shortcut trigger is temporary (gone in M2),
 * but the collector INTERFACE and the placeholder data flow are
 * production code that survives.
 */

import type { InteractionEvent } from '../data/types.js';
import { PLACEHOLDER_INTERACTION_EVENT } from '../data/placeholder.js';

export type Collector = {
  /** Start observing. Idempotent. */
  start(): void;
  /** Stop observing. Idempotent. Releases any listeners. */
  stop(): void;
  /** Subscribe to interaction events. Returns an unsubscribe function. */
  onInteraction(handler: (event: InteractionEvent) => void): () => void;
  /** Identify the URL patterns this collector matches. */
  matches(url: string): boolean;
};

/**
 * M1 placeholder collector. Emits a synthetic InteractionEvent when
 * the user presses Ctrl/Cmd+Shift+F. Also has a `fireNow()` method
 * that emits unconditionally (used by the debug button).
 */
export class PlaceholderCollector implements Collector {
  private handlers = new Set<(e: InteractionEvent) => void>();
  private running = false;
  private keyHandler: ((e: KeyboardEvent) => void) | null = null;
  private cycleIndex = 0;

  start(): void {
    if (this.running) return;
    this.running = true;
    this.keyHandler = (e: KeyboardEvent) => {
      const isMeta = e.metaKey || e.ctrlKey;
      if (isMeta && e.shiftKey && (e.key === 'F' || e.key === 'f')) {
        e.preventDefault();
        this.fireNow();
      }
    };
    window.addEventListener('keydown', this.keyHandler, { passive: false });
  }

  stop(): void {
    if (!this.running) return;
    this.running = false;
    if (this.keyHandler) {
      window.removeEventListener('keydown', this.keyHandler);
      this.keyHandler = null;
    }
  }

  onInteraction(handler: (event: InteractionEvent) => void): () => void {
    this.handlers.add(handler);
    return () => this.handlers.delete(handler);
  }

  matches(_url: string): boolean {
    // Placeholder matches all URLs in M1.
    return true;
  }

  /**
   * Fire a synthetic interaction. Cycles through confidence tiers
   * so the user can see each branch of the design.
   */
  fireNow(): void {
    const event: InteractionEvent = {
      ...PLACEHOLDER_INTERACTION_EVENT,
      id: `placeholder-${Date.now()}-${this.cycleIndex}`,
      timestamp: new Date().toISOString(),
    };
    this.cycleIndex = (this.cycleIndex + 1) % 3;
    for (const h of this.handlers) h(event);
  }
}

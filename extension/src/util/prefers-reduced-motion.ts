/**
 * Reduced-motion preference detection.
 *
 * Per docs/MOTION-LANGUAGE.md: "prefers-reduced-motion: reduce is fully
 * respected. Non-negotiable." This module exposes a reactive function
 * and a one-shot check. Components should re-check on media-query
 * changes (e.g., when the user changes their system preference).
 */

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function onReducedMotionChange(handler: (reduced: boolean) => void): () => void {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return () => {};
  }
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const listener = (event: MediaQueryListEvent) => handler(event.matches);
  mq.addEventListener('change', listener);
  return () => mq.removeEventListener('change', listener);
}

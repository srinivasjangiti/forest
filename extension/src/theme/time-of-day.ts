/**
 * Time-of-day classification.
 *
 * The forest's palette is driven by the actual time of day, not by user
 * input. The four states are continuous — transitions happen at the
 * boundaries (dawn → day, day → dusk, dusk → night, night → dawn).
 *
 * Per docs/MOTION-LANGUAGE.md: "The light is a function of the clock,
 * not of user activity."
 */

import type { TimeOfDay } from '../data/types.js';

const HOUR_DAWN_START = 5; // 05:00
const HOUR_DAY_START = 8; // 08:00
const HOUR_DUSK_START = 17; // 17:00
const HOUR_NIGHT_START = 20; // 20:00

export function timeOfDayFromHour(hour: number): TimeOfDay {
  if (hour >= HOUR_DAWN_START && hour < HOUR_DAY_START) return 'dawn';
  if (hour >= HOUR_DAY_START && hour < HOUR_DUSK_START) return 'day';
  if (hour >= HOUR_DUSK_START && hour < HOUR_NIGHT_START) return 'dusk';
  return 'night';
}

export function timeOfDayNow(now: Date = new Date()): TimeOfDay {
  return timeOfDayFromHour(now.getHours());
}

/**
 * Returns a value 0..1 representing how strongly the current moment
 * belongs to the given time-of-day. Used to interpolate between
 * adjacent palettes during transitions.
 */
export function timeOfDayWeight(target: TimeOfDay, now: Date = new Date()): number {
  const hour = now.getHours() + now.getMinutes() / 60;

  switch (target) {
    case 'dawn': {
      // Peaks at 6:30, fades to 0 by 8:00 and 5:00
      const dist = Math.min(Math.abs(hour - 6.5), Math.abs(hour - 6.5 + 24), Math.abs(hour - 6.5 - 24));
      return Math.max(0, 1 - dist / 1.5);
    }
    case 'day': {
      // Strong from 10:00 to 16:00
      if (hour >= 10 && hour <= 16) return 1;
      const dist = hour < 10 ? 10 - hour : hour - 16;
      return Math.max(0, 1 - dist / 2);
    }
    case 'dusk': {
      // Peaks at 18:30, fades to 0 by 17:00 and 20:00
      const dist = Math.abs(hour - 18.5);
      return Math.max(0, 1 - dist / 1.5);
    }
    case 'night': {
      // Strong from 22:00 to 04:00
      if (hour >= 22 || hour <= 4) return 1;
      const dist = hour < 22 ? 22 - hour : hour - 4;
      return Math.max(0, 1 - dist / 2);
    }
  }
}

import { describe, it, expect } from 'vitest';
import { timeOfDayFromHour, timeOfDayWeight } from '../src/theme/time-of-day.js';
import { FOREST_PALETTES, paletteFor } from '../src/theme/palettes.js';
import { ECOSYSTEMS, ecosystem } from '../src/theme/ecosystem.js';

describe('time-of-day', () => {
  it('classifies hours into the four states', () => {
    expect(timeOfDayFromHour(3)).toBe('night');
    expect(timeOfDayFromHour(6)).toBe('dawn');
    expect(timeOfDayFromHour(12)).toBe('day');
    expect(timeOfDayFromHour(18)).toBe('dusk');
    expect(timeOfDayFromHour(22)).toBe('night');
  });

  it('weights the active time-of-day more strongly than the inactive ones', () => {
    const dawn = new Date('2026-07-20T06:30:00');
    expect(timeOfDayWeight('dawn', dawn)).toBeGreaterThan(0.9);
    expect(timeOfDayWeight('night', dawn)).toBeLessThan(0.1);
  });
});

describe('palettes', () => {
  it('exposes a palette for every time-of-day', () => {
    expect(FOREST_PALETTES.dawn).toBeDefined();
    expect(FOREST_PALETTES.day).toBeDefined();
    expect(FOREST_PALETTES.dusk).toBeDefined();
    expect(FOREST_PALETTES.night).toBeDefined();
  });

  it('returns the correct palette for a time-of-day', () => {
    expect(paletteFor('night')).toBe(FOREST_PALETTES.night);
  });
});

describe('ecosystems', () => {
  it('exposes a forest ecosystem', () => {
    expect(ECOSYSTEMS.forest).toBeDefined();
    expect(ECOSYSTEMS.forest.palettes).toBe(FOREST_PALETTES);
  });

  it('default ecosystem is forest', () => {
    expect(ecosystem().slug).toBe('forest');
  });
});

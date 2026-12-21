import { describe, expect, it } from 'bun:test';
import {
  adjacentKeyTypo,
  buildTypingSchedule,
  fittsDuration,
  formatCountValue,
  lerpAngle,
  nearestViewportEdge,
  smoothEase
} from '../physics';

describe('motion physics engine', () => {
  it('smoothEase stays clamped at endpoints and rises monotonically', () => {
    expect(smoothEase(-0.5)).toBe(0);
    expect(smoothEase(0)).toBe(0);
    expect(smoothEase(1)).toBe(1);
    expect(smoothEase(2)).toBe(1);
    expect(smoothEase(0.25)).toBeLessThan(smoothEase(0.5));
    expect(smoothEase(0.5)).toBeLessThan(smoothEase(0.75));
  });

  it('fittsDuration scales logarithmically with distance and inversely with target size', () => {
    const shortMove = fittsDuration(40, 24, 0.5);
    const longMove = fittsDuration(400, 24, 0.5);
    const tinyTarget = fittsDuration(200, 4, 0.5);
    const largeTarget = fittsDuration(200, 48, 0.5);

    expect(longMove).toBeGreaterThan(shortMove);
    expect(tinyTarget).toBeGreaterThan(largeTarget);
  });

  it('buildTypingSchedule ends showing all characters with empty slip and respects maxDurationMs cap', () => {
    const chars = Array.from('Website cepat tanpa biaya server bulanan.');
    const steps = buildTypingSchedule(chars, 42, false, 900);
    expect(steps.length).toBe(chars.length);
    const last = steps[steps.length - 1];
    expect(last.n).toBe(chars.length);
    expect(last.extra).toBe('');
    expect(last.t).toBeLessThanOrEqual(920);
  });

  it('adjacentKeyTypo preserves letter case and returns null for punctuation', () => {
    const lower = adjacentKeyTypo('a');
    expect(lower).not.toBeNull();
    expect(lower).toBe(lower!.toLowerCase());

    const upper = adjacentKeyTypo('A');
    expect(upper).not.toBeNull();
    expect(upper).toBe(upper!.toUpperCase());

    expect(adjacentKeyTypo(' ')).toBeNull();
    expect(adjacentKeyTypo('.')).toBeNull();
  });

  it('nearestViewportEdge returns an offscreen point on the closest side', () => {
    expect(nearestViewportEdge({ x: 10, y: 200 }, 1280, 720)).toEqual({ x: -48, y: 200 });
    expect(nearestViewportEdge({ x: 1270, y: 200 }, 1280, 720)).toEqual({ x: 1328, y: 200 });
    expect(nearestViewportEdge({ x: 600, y: 12 }, 1280, 720)).toEqual({ x: 600, y: -48 });
    expect(nearestViewportEdge({ x: 600, y: 710 }, 1280, 720)).toEqual({ x: 600, y: 768 });
  });

  it('lerpAngle wraps cleanly across the -PI / PI boundary', () => {
    const next = lerpAngle(Math.PI - 0.1, -Math.PI + 0.1, 0.5);
    expect(Math.abs(Math.abs(next) - Math.PI)).toBeLessThan(0.05);
  });

  it('formatCountValue mirrors template decimal precision', () => {
    expect(formatCountValue(749.8, '750')).toBe('750');
    expect(formatCountValue(2.5, '2.5')).toBe('2.5');
    expect(formatCountValue(12.345, '12.34')).toBe('12.35');
  });
});

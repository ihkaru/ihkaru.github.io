import type { Anchor, Point, TypingStep } from './types';

/**
 * Asymmetric smootherstep easing matched to winc.si pointer feel.
 */
export function smoothEase(t: number): number {
  const clamped = Math.min(Math.max(t, 0), 1);
  const u = Math.pow(clamped, 0.86);
  return u * u * u * (10 - 15 * u + 6 * u * u);
}

/**
 * Fitts's law travel duration in milliseconds.
 */
export function fittsDuration(distance: number, targetSize: number, pace: number): number {
  return (120 + 140 * Math.log2(distance / Math.max(targetSize, 6) + 1)) * pace;
}

export function gaussianRandom(): number {
  const u1 = Math.random() || 1e-9;
  const u2 = Math.random();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

export function hesitationMs(): number {
  return Math.exp(Math.log(85) + 0.32 * gaussianRandom());
}

const KEY_ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm', '1234567890'];

export function adjacentKeyTypo(ch: string): string | null {
  const lower = ch.toLowerCase();
  for (const row of KEY_ROWS) {
    const idx = row.indexOf(lower);
    if (idx < 0) continue;
    const neighbor =
      idx === 0 ? 1 : idx === row.length - 1 ? idx - 1 : idx + (Math.random() < 0.5 ? -1 : 1);
    return ch === lower ? row[neighbor] : row[neighbor].toUpperCase();
  }
  return null;
}

/**
 * Builds a humanized typing timeline with optional realistic typo-and-backspace beat.
 */
export function buildTypingSchedule(
  chars: string[],
  baseCharMs: number,
  allowTypo: boolean,
  maxDurationMs = 1150
): TypingStep[] {
  const delayAt = (i: number): number => {
    if (chars[i] === '') return 0;
    const prev = chars[i - 1] ?? ' ';
    let d = Math.exp(Math.log(baseCharMs) + 0.33 * gaussianRandom());
    if (/\s/.test(prev)) d *= 1.45;
    if (/[,.;:!?]/.test(prev)) d *= 1.85;
    if (/[A-Z]/.test(chars[i])) d *= 1.15;
    return d;
  };

  const steps: TypingStep[] = [];
  let elapsed = 0;
  let typoUsed = false;

  for (let i = 0; i < chars.length; i++) {
    const shouldTypo =
      allowTypo &&
      !typoUsed &&
      i > 3 &&
      i < chars.length - 5 &&
      chars[i] !== ' ' &&
      Math.random() < 1 / 48;
    const wrong = shouldTypo ? adjacentKeyTypo(chars[i]) : null;

    if (wrong) {
      typoUsed = true;
      let slip = wrong;
      elapsed += delayAt(i);
      steps.push({ t: elapsed, n: i, extra: slip });

      const overrun = 1 + (Math.random() < 0.5 ? 0 : 1);
      for (let k = 1; k <= overrun && i + k < chars.length; k++) {
        slip += chars[i + k];
        elapsed += delayAt(i + k);
        steps.push({ t: elapsed, n: i, extra: slip });
      }

      elapsed += 210 + Math.random() * 170;
      while (slip.length > 0) {
        slip = Array.from(slip).slice(0, -1).join('');
        elapsed += 65 + Math.random() * 35;
        steps.push({ t: elapsed, n: i, extra: slip });
      }
      elapsed += 95;
    }

    elapsed += delayAt(i);
    steps.push({ t: elapsed, n: i + 1, extra: '' });
  }

  const speedFactor = Math.min(Math.max(elapsed / maxDurationMs, 1), 4.2);
  return steps.map((s) => ({ ...s, t: s.t / speedFactor }));
}

export function resolveAnchor(anchor: Anchor): Point {
  if (anchor.kind === 'point') return anchor.point;
  if (anchor.kind === 'getter') return anchor.get();
  const rect = anchor.el.getBoundingClientRect();
  return {
    x: rect.left + rect.width * anchor.fx + (anchor.dx ?? 0),
    y: rect.top + rect.height * anchor.fy + (anchor.dy ?? 0)
  };
}

export function offsetAnchor(anchor: Anchor, dx: number, dy: number): Anchor {
  if (anchor.kind === 'element') {
    return {
      ...anchor,
      dx: (anchor.dx ?? 0) + dx,
      dy: (anchor.dy ?? 0) + dy
    };
  }
  if (anchor.kind === 'point') {
    return {
      kind: 'point',
      point: { x: anchor.point.x + dx, y: anchor.point.y + dy }
    };
  }
  return {
    kind: 'getter',
    get: () => {
      const p = anchor.get();
      return { x: p.x + dx, y: p.y + dy };
    }
  };
}

export function nearestViewportEdge(pt: Point, vw: number, vh: number): Point {
  const distances = [pt.x, vw - pt.x, pt.y, vh - pt.y];
  const minIdx = distances.indexOf(Math.min(...distances));
  const cx = Math.min(Math.max(pt.x, 0), vw);
  const cy = Math.min(Math.max(pt.y, 0), vh);
  return [
    { x: -48, y: cy },
    { x: vw + 48, y: cy },
    { x: cx, y: -48 },
    { x: cx, y: vh + 48 }
  ][minIdx];
}

export function lerpAngle(current: number, target: number, factor: number): number {
  const delta = Math.atan2(Math.sin(target - current), Math.cos(target - current));
  return current + delta * factor;
}

export function formatCountValue(value: number, template: string): string {
  const decimals = template.split('.')[1]?.length ?? 0;
  return value.toFixed(decimals);
}

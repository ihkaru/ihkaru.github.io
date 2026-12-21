import type { CursorColor, Point, ToolKind } from './types';

export const CURSOR_COLORS: readonly CursorColor[] = [
  'blue',
  'red',
  'green',
  'ochre',
  'violet',
  'pink',
  'rust',
  'pine',
  'deep',
  'olive',
  'maroon'
];

export const COLLABORATOR_NAMES: readonly string[] = [
  'Ada',
  'Leo',
  'Mia',
  'Kai',
  'Zoe',
  'Nia',
  'Eko',
  'Sam',
  'Noa',
  'Eli',
  'Rui',
  'Adi',
  'Jun',
  'Oli'
];

export const TOOL_SVG_BODY: Record<ToolKind, string> = {
  arrow: '<path class="rv-body" d="M2 2L14 6.7L8.7 8.7L6.7 14Z"/>',
  cross:
    '<path class="rv-rim" d="M8 2.5V13.5M2.5 8H13.5"/><circle class="rv-rim" cx="8" cy="8" r="2.8"/><path class="rv-ink" d="M8 2.5V13.5M2.5 8H13.5"/><circle class="rv-ink" cx="8" cy="8" r="2.8"/>',
  ibeam:
    '<path class="rv-rim" d="M6 2.5H10M6 13.5H10M8 2.5V13.5"/><path class="rv-ink" d="M6 2.5H10M6 13.5H10M8 2.5V13.5"/>',
  resize:
    '<path class="rv-rim" d="M4 4L12 12M4 4V7.5M4 4H7.5M12 12V8.5M12 12H8.5"/><path class="rv-ink" d="M4 4L12 12M4 4V7.5M4 4H7.5M12 12V8.5M12 12H8.5"/>',
  pen: '<path class="rv-body" d="M2 14L3.3 10L10.6 2.7L13.3 5.4L6 12.7Z"/>'
};

export const TOOL_HOTSPOTS: Record<ToolKind, Point> = {
  arrow: { x: 2, y: 2 },
  cross: { x: 8, y: 8 },
  ibeam: { x: 8, y: 8 },
  resize: { x: 8, y: 8 },
  pen: { x: 2, y: 14 }
};

export const ARROW_REST_ANGLE = Math.atan2(-1, -1);

export const MOTION_TIMING = {
  pace: 0.5,
  charDelayMs: 42,
  frameFadeMs: 460,
  guideFadeMs: 560,
  plainCharMs: 28,
  plainMinMs: 220,
  plainMaxMs: 1100,
  plainStaggerMs: 65,
  plainStaggerCapMs: 780,
  textFrameFadeMs: 320,
  countMs: 1200,
  highlightStaggerMs: 45,
  highlightCapMs: 640,
  highlightSweepMs: 440,
  headlineStartScale: 0.52,
  resizeMs: 480,
  spawnGraceMs: 400,
  extraHands: 5,
  idleRetireMs: 2200,
  scrollRetireMs: 240,
  idleDriftChance: 0.22,
  pointerIdleMs: 1400,
  orbitDurationMs: 6000,
  revealDelayMs: 120,
  fontWaitMs: 900
} as const;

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
  pace: 1.0,
  charDelayMs: 68,
  frameFadeMs: 620,
  guideFadeMs: 700,
  plainCharMs: 44,
  plainMinMs: 340,
  plainMaxMs: 1850,
  plainStaggerMs: 135,
  plainStaggerCapMs: 1350,
  textFrameFadeMs: 420,
  countMs: 1650,
  highlightStaggerMs: 85,
  highlightCapMs: 850,
  highlightSweepMs: 700,
  headlineStartScale: 0.52,
  resizeMs: 780,
  spawnGraceMs: 460,
  extraHands: 6,
  idleRetireMs: 2800,
  scrollRetireMs: 260,
  idleDriftChance: 0.22,
  pointerIdleMs: 1600,
  orbitDurationMs: 6500,
  revealDelayMs: 180,
  fontWaitMs: 900
} as const;

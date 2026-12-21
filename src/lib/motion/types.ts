export type ToolKind = 'arrow' | 'cross' | 'ibeam' | 'resize' | 'pen';

export type CursorColor =
  | 'blue'
  | 'red'
  | 'green'
  | 'ochre'
  | 'violet'
  | 'pink'
  | 'rust'
  | 'pine'
  | 'deep'
  | 'olive'
  | 'maroon';

export interface Point {
  x: number;
  y: number;
}

export interface AnchorPoint {
  kind: 'point';
  point: Point;
}

export interface AnchorElement {
  kind: 'element';
  el: Element;
  fx: number;
  fy: number;
  dx?: number;
  dy?: number;
}

export interface AnchorGetter {
  kind: 'getter';
  get: () => Point;
}

export type Anchor = AnchorPoint | AnchorElement | AnchorGetter;

export interface HandAction {
  t0: number;
  t1: number;
  from: Anchor;
  to: Anchor;
  tool: ToolKind;
  down?: boolean;
  aim?: boolean;
  bow?: number;
  ease?: (t: number) => number;
  path?: (progress: number, now: number) => Point | null;
}

export interface TypingStep {
  t: number;
  n: number;
  extra: string;
}

export interface ScheduledEvent {
  t: number;
  fn: () => void;
  job: BuildJob | null;
}

export interface ScheduledDriver {
  t0: number;
  t1: number;
  fn: (progress: number, now: number) => void;
  job: BuildJob | null;
}

export interface BuildJob {
  events: Set<ScheduledEvent>;
  drivers: Set<ScheduledDriver>;
  hands: Set<HandActorLike>;
}

export interface HandActorLike {
  el: HTMLElement;
  acts: HandAction[];
  free: number;
  at: Anchor;
  pos: Point;
  aim: boolean;
  tool: ToolKind | null;
  down: boolean;
  color: CursorColor;
  name: string;
  setTool: (tool: ToolKind) => void;
  setDown: (down: boolean) => void;
  place: (pos: Point) => void;
  update: (now: number, resolveAnchor: (a: Anchor) => Point) => void;
}

export interface RevealLeaf {
  el: HTMLElement;
  chars: string[];
  rest: Range | null;
  nodes: Text[] | null;
  shown: number;
  hand: boolean;
  framed: boolean;
  resizable: boolean;
}

export interface SectionPlan {
  section: HTMLElement;
  frames: HTMLElement[];
  leaves: RevealLeaf[];
  counts: HTMLElement[];
  highlights: HTMLElement[];
}

export interface ChoreographyStatus {
  enabled: boolean;
  activeHands: number;
  reducedMotion: boolean;
}

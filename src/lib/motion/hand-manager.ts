import {
  ARROW_REST_ANGLE,
  COLLABORATOR_NAMES,
  CURSOR_COLORS,
  MOTION_TIMING,
  TOOL_HOTSPOTS,
  TOOL_SVG_BODY
} from './palette';
import {
  fittsDuration,
  lerpAngle,
  nearestViewportEdge,
  offsetAnchor,
  resolveAnchor,
  smoothEase
} from './physics';
import type { Anchor, CursorColor, HandAction, HandActorLike, Point, ToolKind } from './types';

export class HandActor implements HandActorLike {
  public el: HTMLElement;
  public acts: HandAction[] = [];
  public free: number;
  public at: Anchor;
  public color: CursorColor;
  public name: string;
  public aim = false;
  public tool: ToolKind | null = null;
  public down = false;
  public pos: Point;

  private iconEl: HTMLSpanElement;
  private heading = ARROW_REST_ANGLE;

  constructor(container: HTMLElement, index: number, startPos: Point, freeAt: number) {
    this.color = CURSOR_COLORS[index % CURSOR_COLORS.length];
    this.name = COLLABORATOR_NAMES[index % COLLABORATOR_NAMES.length];

    this.el = document.createElement('i');
    this.el.className = `rv-hand k-${this.color}`;

    this.iconEl = document.createElement('span');
    this.iconEl.className = 'rv-icon';

    const tagEl = document.createElement('span');
    tagEl.className = 'rv-tag';
    tagEl.textContent = this.name;
    tagEl.style.rotate = `${(Math.random() - 0.5) * 9}deg`;

    this.el.append(this.iconEl, tagEl);
    container.append(this.el);

    this.pos = startPos;
    this.at = { kind: 'point', point: startPos };
    this.free = freeAt;
    this.setTool('arrow');
    this.place(startPos);
  }

  public setTool(tool: ToolKind): void {
    if (tool === this.tool) return;
    this.tool = tool;
    this.iconEl.innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true">${TOOL_SVG_BODY[tool]}</svg>`;
    this.el.dataset.tool = tool;
    const hotspot = TOOL_HOTSPOTS[tool];
    this.iconEl.style.transformOrigin = `${hotspot.x}px ${hotspot.y}px`;
  }

  public setDown(down: boolean): void {
    if (down === this.down) return;
    this.down = down;
    this.el.classList.toggle('is-down', down);
  }

  public place(pos: Point): void {
    const tool = this.tool ?? 'arrow';
    const dx = pos.x - this.pos.x;
    const dy = pos.y - this.pos.y;

    if (!this.aim) {
      this.heading = ARROW_REST_ANGLE;
    } else if (Math.hypot(dx, dy) > 0.8) {
      this.heading = lerpAngle(this.heading, Math.atan2(dy, dx), 0.25);
    }

    this.pos = pos;
    const hotspot = TOOL_HOTSPOTS[tool];
    const angle = tool === 'arrow' ? this.heading - ARROW_REST_ANGLE : 0;
    this.el.style.transform = `translate3d(${pos.x - hotspot.x}px, ${pos.y - hotspot.y}px, 0)`;
    this.iconEl.style.rotate = angle ? `${angle}rad` : '';
  }

  public update(now: number, resolve: (a: Anchor) => Point): void {
    while (this.acts.length > 1 && this.acts[0].t1 < now) {
      this.acts.shift();
    }
    const act = this.acts.find((a) => now < a.t1) ?? this.acts.at(-1);
    if (!act) return;

    this.setTool(act.tool);
    this.setDown(Boolean(act.down && now >= act.t0 && now < act.t1));
    this.aim = Boolean(act.aim && now >= act.t0 && now < act.t1);

    const rawT = Math.min(Math.max((now - act.t0) / Math.max(act.t1 - act.t0, 1), 0), 1);
    const custom = act.path?.(rawT, now);
    if (custom) {
      this.place(custom);
      return;
    }

    const p0 = resolve(act.from);
    const p1 = resolve(act.to);
    const eased = act.ease ? act.ease(rawT) : smoothEase(rawT);
    const dx = p1.x - p0.x;
    const dy = p1.y - p0.y;
    const arc = (act.bow ?? 0) * Math.sin(Math.PI * eased);

    this.place({
      x: p0.x + dx * eased - dy * arc,
      y: p0.y + dy * eased + dx * arc
    });
  }
}

interface IdleState {
  since: number;
  nextDrift: number;
}

interface OrbitState {
  until: number;
  start: number;
  hands: HandActor[];
  specs: Array<{ r: number; speed: number; phase: number; lag: number }>;
}

export class HandPool {
  public active: HandActor[] = [];
  private retiring: Array<{ hand: HandActor; removeAt: number }> = [];
  private idleMeta = new Map<HandActor, IdleState>();
  private colorCursor = 0;
  private lastScrollAt = -Infinity;
  private lastPointerAt = 0;
  private pointer: Point | null = null;
  private orbit: OrbitState | null = null;
  private lastOrbitTick = 0;
  private container: HTMLElement;

  constructor(container: HTMLElement) {
    this.container = container;
  }

  public markScroll(now: number): void {
    this.lastScrollAt = now;
  }

  public markPointer(point: Point, now: number): void {
    this.pointer = point;
    this.lastPointerAt = now;
  }

  public idealCapacity(): number {
    return Math.round(Math.min(Math.max((window.innerWidth * window.innerHeight) / 110000, 4), 14));
  }

  public acquire(target: Point, earliestAt: number, exclude: HandActor[] = []): HandActor {
    const now = performance.now();
    let best: HandActor | null = null;
    let bestTime = Infinity;

    for (const h of this.active) {
      if (exclude.includes(h)) continue;
      const cur = resolveAnchor(h.at);
      const arrival = Math.max(
        Math.max(h.free, now) + fittsDuration(Math.hypot(target.x - cur.x, target.y - cur.y), 24, MOTION_TIMING.pace),
        earliestAt
      );
      if (arrival < bestTime) {
        best = h;
        bestTime = arrival;
      }
    }

    const cap = this.idealCapacity();
    const hardCap = cap + MOTION_TIMING.extraHands + 6;
    const overdue = best ? bestTime - Math.max(now, earliestAt) > 950 : true;
    const spawnPenalty =
      this.active.length < cap
        ? 110
        : this.active.length < cap + MOTION_TIMING.extraHands
          ? MOTION_TIMING.spawnGraceMs
          : overdue && this.active.length < hardCap
            ? 80
            : Infinity;

    if (spawnPenalty < Infinity) {
      const edge = nearestViewportEdge(target, window.innerWidth, window.innerHeight);
      const spawnArrival = Math.max(
        now + fittsDuration(Math.hypot(target.x - edge.x, target.y - edge.y), 24, MOTION_TIMING.pace),
        earliestAt
      );
      if (!best || spawnArrival + spawnPenalty < bestTime) {
        const created = new HandActor(this.container, this.colorCursor++, edge, now);
        this.active.push(created);
        this.idleMeta.delete(created);
        return created;
      }
    }

    if (!best) {
      const edge = nearestViewportEdge(target, window.innerWidth, window.innerHeight);
      best = new HandActor(this.container, this.colorCursor++, edge, now);
      this.active.push(best);
    }

    this.idleMeta.delete(best);
    return best;
  }

  public moveHumanized(hand: HandActor, target: Anchor, targetTime: number, targetSize: number, tool: ToolKind = 'arrow'): number {
    const now = performance.now();
    const p0 = resolveAnchor(hand.at);
    const p1 = resolveAnchor(target);
    const start = Math.max(hand.free, now, targetTime - fittsDuration(Math.hypot(p1.x - p0.x, p1.y - p0.y), targetSize, MOTION_TIMING.pace) * 1.15);
    const dist = Math.hypot(p1.x - p0.x, p1.y - p0.y);

    if (dist < 2) {
      hand.free = Math.max(hand.free, start);
      return start;
    }

    const overshoot = (Math.random() < 0.7 ? 1 : -0.5) * (0.02 + Math.random() * 0.045);
    const lateral = Math.min(dist * 0.04, 16) * (Math.random() - 0.5);
    const nx = (p1.x - p0.x) / dist;
    const ny = (p1.y - p0.y) / dist;
    const offX = -nx * dist * overshoot - ny * lateral;
    const offY = -ny * dist * overshoot + nx * lateral;
    const approach = offsetAnchor(target, offX, offY);
    const bow = (Math.random() < 0.5 ? -1 : 1) * (0.03 + Math.random() * 0.05);
    const tMid = start + fittsDuration(dist, targetSize, MOTION_TIMING.pace);

    hand.acts.push({ t0: start, t1: tMid, from: hand.at, to: approach, tool: 'arrow', bow });
    const corrDist = Math.hypot(offX, offY);
    if (corrDist < 1.5) {
      hand.at = target;
      hand.free = tMid;
      return tMid;
    }

    const tEnd = tMid + fittsDuration(corrDist, targetSize, MOTION_TIMING.pace) * 0.78;
    hand.acts.push({ t0: tMid, t1: tEnd, from: approach, to: target, tool, bow: bow * 0.25 });
    hand.at = target;
    hand.free = tEnd;
    return tEnd;
  }

  public hold(hand: HandActor, t0: number, t1: number, tool: ToolKind, down = false): void {
    hand.acts.push({ t0, t1, from: hand.at, to: hand.at, tool, down });
    hand.free = Math.max(hand.free, t1);
  }

  public drag(hand: HandActor, target: Anchor, t0: number, t1: number, tool: ToolKind, down = false, ease?: (t: number) => number): void {
    hand.acts.push({ t0, t1, from: hand.at, to: target, tool, down, ease, bow: 0 });
    hand.at = target;
    hand.free = Math.max(hand.free, t1);
  }

  public spawnIntroOrbit(anchorEl: Element, now: number): number {
    const duration = 2100;
    const maxOrbit = window.innerWidth < 640 ? 3 : 6;
    const count = Math.min(this.idealCapacity(), maxOrbit);
    for (let i = 0; i < count; i++) {
      const radiusFactor = 0.78 + Math.random() * 0.45;
      const speed = (0.0018 + Math.random() * 0.0011) * (i % 4 === 3 ? -1 : 1);
      const phase = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const getOrbitPt = (t: number): Point => {
        const rect = anchorEl.getBoundingClientRect();
        const angle = phase + speed * (t - now);
        return {
          x: rect.left + rect.width / 2 + Math.cos(angle) * Math.max(rect.width * 0.52, 85) * radiusFactor,
          y: rect.top + rect.height / 2 + Math.sin(angle) * Math.max(rect.height * 0.48, 75) * radiusFactor * 0.85
        };
      };
      const target0 = getOrbitPt(now);
      const spread = Math.max(window.innerWidth, window.innerHeight) * 0.65;
      const startPt = { x: target0.x + Math.cos(phase) * spread, y: target0.y + Math.sin(phase) * spread };
      const flyInMs = 620 + Math.random() * 260;
      const hand = new HandActor(this.container, this.colorCursor++, startPt, now);
      this.active.push(hand);
      hand.acts.push({
        t0: now,
        t1: now + duration,
        from: hand.at,
        to: hand.at,
        tool: 'arrow',
        aim: true,
        path: (_p, tNow) => {
          const dest = getOrbitPt(tNow);
          const k = smoothEase(Math.min((tNow - now) / flyInMs, 1));
          return { x: startPt.x + (dest.x - startPt.x) * k, y: startPt.y + (dest.y - startPt.y) * k };
        }
      });
      hand.at = { kind: 'getter', get: () => getOrbitPt(now + duration) };
      hand.free = now + duration * 0.55;
    }
    return now + 520;
  }

  public tryStartPointerOrbit(now: number): void {
    if (!this.pointer || now - this.lastPointerAt > MOTION_TIMING.pointerIdleMs) return;
    const hands = [...this.active];
    while (hands.length < Math.min(4, this.idealCapacity())) {
      const h = new HandActor(this.container, this.colorCursor++, nearestViewportEdge(this.pointer, window.innerWidth, window.innerHeight), now);
      this.active.push(h);
      hands.push(h);
    }
    for (const extra of hands.splice(6)) {
      this.retire(extra, now);
    }
    for (const h of hands) {
      h.acts = [];
      h.setTool('arrow');
      h.setDown(false);
      h.aim = true;
      this.idleMeta.delete(h);
    }
    this.orbit = {
      until: now + MOTION_TIMING.orbitDurationMs,
      start: now,
      hands,
      specs: hands.map((_, i) => ({
        r: 28 + Math.random() * 32,
        speed: (0.0018 + Math.random() * 0.0016) * (i % 4 === 3 ? -1 : 1),
        phase: (i / hands.length) * Math.PI * 2,
        lag: 120 + Math.random() * 220
      }))
    };
  }

  public tick(now: number): boolean {
    if (this.orbit && this.pointer) {
      const dt = Math.min(now - (this.lastOrbitTick || now), 50);
      this.lastOrbitTick = now;
      if (now > this.orbit.until || now - this.lastPointerAt > MOTION_TIMING.pointerIdleMs) {
        for (const h of this.orbit.hands) {
          this.retire(h, now);
        }
        this.orbit = null;
      } else {
        this.orbit.hands.forEach((h, idx) => {
          const spec = this.orbit!.specs[idx];
          const angle = spec.phase + spec.speed * (now - this.orbit!.start);
          const targetX = this.pointer!.x + Math.cos(angle) * spec.r;
          const targetY = this.pointer!.y + Math.sin(angle) * spec.r * 0.85;
          const alpha = 1 - Math.exp(-dt / spec.lag);
          h.place({ x: h.pos.x + (targetX - h.pos.x) * alpha, y: h.pos.y + (targetY - h.pos.y) * alpha });
        });
      }
    } else {
      for (const h of this.active) {
        h.update(now, resolveAnchor);
      }
    }

    for (let i = this.active.length - 1; i >= 0 && !this.orbit; i--) {
      const h = this.active[i];
      const busyUntil = Math.max(h.free, h.acts.at(-1)?.t1 ?? 0);
      if (busyUntil > now) continue;
      let meta = this.idleMeta.get(h);
      if (!meta) {
        meta = { since: busyUntil, nextDrift: now + 550 + Math.random() * 850 };
        this.idleMeta.set(h, meta);
        h.acts.push({ t0: now, t1: now + 1, from: h.at, to: h.at, tool: 'arrow' });
      }
      const offscreen = h.pos.x < 0 || h.pos.y < 0 || h.pos.x > window.innerWidth || h.pos.y > window.innerHeight;
      if (now - meta.since > MOTION_TIMING.idleRetireMs || offscreen || now - this.lastScrollAt < MOTION_TIMING.scrollRetireMs) {
        this.retire(h, now);
      } else if (now >= meta.nextDrift) {
        meta.nextDrift = now + 1200 + Math.random() * 1300;
        if (Math.random() <= MOTION_TIMING.idleDriftChance) {
          const ang = Math.random() * Math.PI * 2;
          const dist = 18 + Math.random() * 38;
          const dest: Anchor = { kind: 'point', point: { x: h.pos.x + Math.cos(ang) * dist, y: h.pos.y + Math.sin(ang) * dist } };
          h.at = { kind: 'point', point: h.pos };
          h.acts.push({ t0: now, t1: now + 680 + Math.random() * 380, from: h.at, to: dest, tool: 'arrow', bow: 0.12 });
          h.at = dest;
          h.free = now + 1060;
        }
      }
    }

    for (let i = this.retiring.length - 1; i >= 0; i--) {
      const entry = this.retiring[i];
      entry.hand.update(now, resolveAnchor);
      if (now >= entry.removeAt) {
        entry.hand.el.remove();
        this.retiring.splice(i, 1);
      }
    }

    return this.active.length > 0 || this.retiring.length > 0 || this.orbit !== null;
  }

  public retire(hand: HandActor, now: number): void {
    const idx = this.active.indexOf(hand);
    if (idx >= 0) this.active.splice(idx, 1);
    this.idleMeta.delete(hand);
    const cur = hand.pos;
    const exit = nearestViewportEdge(cur, window.innerWidth, window.innerHeight);
    const tEnd = now + fittsDuration(Math.hypot(exit.x - cur.x, exit.y - cur.y), 40, MOTION_TIMING.pace) * 1.1;
    hand.at = { kind: 'point', point: cur };
    hand.acts = [{ t0: now, t1: tEnd, from: hand.at, to: { kind: 'point', point: exit }, tool: 'arrow', bow: 0.06 * (Math.random() < 0.5 ? -1 : 1) }];
    this.retiring.push({ hand, removeAt: tEnd + 60 });
  }

  public reset(): void {
    for (const h of this.active) h.el.remove();
    for (const r of this.retiring) r.hand.el.remove();
    this.active = [];
    this.retiring = [];
    this.idleMeta.clear();
    this.orbit = null;
  }
}

import { HandPool } from './hand-manager';
import { MOTION_TIMING } from './palette';
import {
  buildTypingSchedule,
  formatCountValue,
  hesitationMs,
  resolveAnchor,
  smoothEase
} from './physics';
import { FrameScheduler } from './scheduler';
import type { Anchor, BuildJob, ChoreographyStatus, RevealLeaf, SectionPlan } from './types';

interface TextNodeSlice {
  node: Text;
  start: number;
  end: number;
  codeUnits: number[];
}

interface CustomHighlightLike {
  add: (range: Range) => void;
  delete: (range: Range) => void;
  clear: () => void;
}

interface CSSHighlightsRegistry {
  set: (name: string, highlight: CustomHighlightLike) => void;
  delete: (name: string) => void;
}

function getHighlightRegistry(): CSSHighlightsRegistry | null {
  const cssObj = (globalThis as unknown as { CSS?: { highlights?: CSSHighlightsRegistry } }).CSS;
  return cssObj?.highlights ?? null;
}

function createHighlight(): CustomHighlightLike | null {
  const Ctor = (globalThis as unknown as { Highlight?: new () => CustomHighlightLike }).Highlight;
  if (!Ctor) return null;
  try {
    return new Ctor();
  } catch {
    return null;
  }
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isClearlyInViewport(el: Element): boolean {
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight;
  return r.height > 0 && r.top < vh * 0.86 && r.bottom > vh * 0.08;
}

function isFullyOutOfView(el: Element): boolean {
  const r = el.getBoundingClientRect();
  return r.bottom < -40 || r.top > window.innerHeight + 40;
}

function buildTextSlices(el: HTMLElement): { chars: string[]; slices: TextNodeSlice[] } {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const chars: string[] = [];
  const slices: TextNodeSlice[] = [];
  let cursor = 0;
  let current = walker.nextNode();

  while (current) {
    const textNode = current as Text;
    const raw = textNode.nodeValue ?? '';
    if (raw.length > 0) {
      const graphemes = Array.from(raw);
      const codeUnits: number[] = [];
      let unitOffset = 0;
      for (const ch of graphemes) {
        codeUnits.push(unitOffset);
        unitOffset += ch.length;
        chars.push(ch);
      }
      codeUnits.push(unitOffset);
      slices.push({
        node: textNode,
        start: cursor,
        end: cursor + graphemes.length,
        codeUnits
      });
      cursor += graphemes.length;
    }
    current = walker.nextNode();
  }

  return { chars, slices };
}

function setRangeFromCharIndex(range: Range, slices: TextNodeSlice[], charIdx: number): void {
  if (slices.length === 0) return;
  const last = slices[slices.length - 1];
  if (charIdx >= last.end) {
    range.setStart(last.node, last.codeUnits[last.codeUnits.length - 1]);
    range.setEnd(last.node, last.codeUnits[last.codeUnits.length - 1]);
    return;
  }
  const clamped = Math.max(0, charIdx);
  for (const slice of slices) {
    if (clamped >= slice.start && clamped < slice.end) {
      const localIdx = clamped - slice.start;
      range.setStart(slice.node, slice.codeUnits[localIdx]);
      range.setEnd(last.node, last.codeUnits[last.codeUnits.length - 1]);
      return;
    }
  }
}

function createFrameElement(variant: 'default' | 'text' | 'clash'): HTMLDivElement {
  const el = document.createElement('div');
  el.className = 'rv-frame';
  if (variant === 'text') el.classList.add('rv-text');
  if (variant === 'clash') el.classList.add('rv-clash');
  el.innerHTML =
    '<i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i><span class="rv-badge"></span>';
  return el;
}

function positionBox(el: HTMLElement, x: number, y: number, w: number, h: number): void {
  const safeW = Math.max(0, w);
  const safeH = Math.max(0, h);
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.style.width = `${safeW}px`;
  el.style.height = `${safeH}px`;
  const badge = el.querySelector<HTMLElement>('.rv-badge');
  if (badge) {
    badge.textContent = `${Math.round(safeW)} × ${Math.round(safeH)}`;
  }
}

function frameDragDuration(width: number, height: number): number {
  const diag = Math.hypot(Math.max(width, 20), Math.max(height, 20));
  return Math.min(Math.max(220 + 115 * Math.log2(diag / 24 + 1), 280), 680);
}

function isHiddenByClosedDetails(el: HTMLElement): boolean {
  const details = el.closest('details:not([open])');
  if (!details) return false;
  const summary = details.querySelector(':scope > summary');
  return !(summary && summary.contains(el));
}

function shouldFrameLeaf(el: HTMLElement, charCount: number): boolean {
  if (el.matches('h1, h2, h3, h4, p, blockquote, figcaption, [data-rv-frame-text]')) return true;
  if (el.closest('[data-rv-frame]') && charCount >= 18) return true;
  return charCount >= 26;
}

export interface ChoreographerOptions {
  handsLayer: HTMLElement;
  onStatusChange?: (status: ChoreographyStatus) => void;
}

export interface Choreographer {
  observe: (root: HTMLElement) => void;
  replay: (root: HTMLElement) => void;
  setEnabled: (next: boolean, root: HTMLElement | null) => void;
  flushAll: () => void;
  handleScroll: () => void;
  handlePointerMove: (x: number, y: number) => void;
  getStatus: () => ChoreographyStatus;
  destroy: () => void;
}

interface BuildUnit {
  id: string;
  section: HTMLElement;
  target: HTMLElement;
  isSectionHead: boolean;
  isHero: boolean;
  plan: SectionPlan;
}

export function createChoreographer(options: ChoreographerOptions): Choreographer {
  const { handsLayer, onStatusChange } = options;
  const handPool = new HandPool(handsLayer);
  const scheduler = new FrameScheduler((now) => {
    const alive = handPool.tick(now);
    emitStatus();
    return alive;
  });

  const highlightRegistry = getHighlightRegistry();
  const untypedHighlight = highlightRegistry ? createHighlight() : null;
  if (highlightRegistry && untypedHighlight) {
    highlightRegistry.set('rv-untyped', untypedHighlight);
  }

  let enabled = !prefersReducedMotion();
  let lastEmittedHands = -1;
  let lastEmittedEnabled = enabled;
  let introOrbitDone = false;
  let pointerOrbitTriggered = false;
  let buildObserver: IntersectionObserver | null = null;
  let flushObserver: IntersectionObserver | null = null;
  let fontsReadyPromise: Promise<void> | null = null;
  let observedRoot: HTMLElement | null = null;

  const unitJobs = new Map<HTMLElement, BuildJob>();
  const unitStates = new Map<HTMLElement, 'pending' | 'building' | 'done'>();
  const unitMap = new Map<HTMLElement, BuildUnit>();
  const sectionLayers = new Map<HTMLElement, HTMLElement>();
  const sectionGuided = new Set<HTMLElement>();
  const leafSliceMap = new WeakMap<RevealLeaf, TextNodeSlice[]>();
  const leafSlipMap = new WeakMap<RevealLeaf, HTMLSpanElement>();
  const activeRanges = new Set<Range>();
  let observedSections: HTMLElement[] = [];
  let observedTargets: HTMLElement[] = [];

  function emitStatus(): void {
    const count = handPool.active.length;
    if (count === lastEmittedHands && enabled === lastEmittedEnabled) return;
    lastEmittedHands = count;
    lastEmittedEnabled = enabled;
    onStatusChange?.({
      enabled,
      activeHands: count,
      reducedMotion: prefersReducedMotion()
    });
  }

  function waitFonts(): Promise<void> {
    if (!fontsReadyPromise) {
      const ready = document.fonts?.ready ?? Promise.resolve();
      const timeout = new Promise<void>((res) => setTimeout(res, MOTION_TIMING.fontWaitMs));
      fontsReadyPromise = Promise.race([ready.then(() => undefined), timeout]);
    }
    return fontsReadyPromise;
  }

  function getOrCreateLayer(section: HTMLElement): HTMLElement {
    const existing = sectionLayers.get(section);
    if (existing && existing.isConnected) return existing;
    const style = window.getComputedStyle(section);
    if (style.position === 'static') {
      section.style.position = 'relative';
    }
    const layer = document.createElement('div');
    layer.className = 'rv-layer';
    layer.setAttribute('aria-hidden', 'true');
    section.append(layer);
    sectionLayers.set(section, layer);
    return layer;
  }

  function clearSectionOverlays(section: HTMLElement): void {
    const layer = sectionLayers.get(section);
    if (layer) {
      layer.remove();
      sectionLayers.delete(section);
    }
    sectionGuided.delete(section);
  }

  function ownsElement(section: HTMLElement, el: Element): boolean {
    return el.closest('[data-rv-section]') === section;
  }

  function revealLeafFinal(leaf: RevealLeaf): void {
    const slip = leafSlipMap.get(leaf);
    if (slip) {
      slip.remove();
      leafSlipMap.delete(leaf);
    }
    if (leaf.rest && untypedHighlight) {
      untypedHighlight.delete(leaf.rest);
      activeRanges.delete(leaf.rest);
      leaf.rest = null;
    }
    leaf.el.classList.remove('rv-hidden');
    leaf.el.style.clipPath = '';
    if (leaf.resizable) {
      leaf.el.style.scale = '';
      leaf.el.style.transformOrigin = '';
    }
    leaf.shown = leaf.chars.length;
  }

  function applyLeafProgress(leaf: RevealLeaf, n: number, extra: string): void {
    const slices = leafSliceMap.get(leaf) ?? [];
    const clamped = Math.min(Math.max(n, 0), leaf.chars.length);
    leaf.shown = clamped;

    if (leaf.rest && untypedHighlight && slices.length > 0) {
      setRangeFromCharIndex(leaf.rest, slices, clamped);
    } else if (leaf.chars.length > 0) {
      const pct = Math.max(0, 100 - (clamped / leaf.chars.length) * 100);
      leaf.el.style.clipPath = pct <= 0.5 ? '' : `inset(0 ${pct.toFixed(1)}% 0 0)`;
    }

    let slip = leafSlipMap.get(leaf);
    if (extra) {
      if (!slip) {
        slip = document.createElement('span');
        slip.className = 'rv-slip';
        slip.setAttribute('aria-hidden', 'true');
        leafSlipMap.set(leaf, slip);
        document.body.append(slip);
      }
      slip.textContent = extra;
      if (leaf.rest) {
        const rangeRect = leaf.rest.getBoundingClientRect();
        const fallbackRect = leaf.el.getBoundingClientRect();
        const left = rangeRect.width > 0 || rangeRect.left > 0 ? rangeRect.left : fallbackRect.left;
        const top = rangeRect.height > 0 || rangeRect.top > 0 ? rangeRect.top : fallbackRect.top;
        slip.style.left = `${left + window.scrollX}px`;
        slip.style.top = `${top + window.scrollY}px`;
      } else {
        const r = leaf.el.getBoundingClientRect();
        slip.style.left = `${r.left + window.scrollX}px`;
        slip.style.top = `${r.top + window.scrollY}px`;
      }
    } else if (slip) {
      slip.remove();
      leafSlipMap.delete(leaf);
    }
  }

  function revealCountFinal(el: HTMLElement): void {
    const target = Number(el.dataset.rvTarget ?? el.dataset.rvCount ?? '0');
    const template = el.dataset.rvFormat ?? el.dataset.rvTarget ?? el.dataset.rvCount ?? '0';
    if (!Number.isNaN(target)) {
      const prefix = el.dataset.rvPrefix ?? '';
      const suffix = el.dataset.rvSuffix ?? '';
      el.textContent = `${prefix}${formatCountValue(target, template)}${suffix}`;
    }
  }

  function flushPlanVisuals(plan: SectionPlan): void {
    for (const f of plan.frames) {
      f.classList.remove('rv-hidden', 'rv-arrive');
    }
    for (const hl of plan.highlights) {
      hl.classList.remove('rv-unlit');
      hl.classList.add('rv-lit');
    }
    for (const c of plan.counts) {
      revealCountFinal(c);
    }
    for (const leaf of plan.leaves) {
      revealLeafFinal(leaf);
    }
  }

  function flushSectionVisuals(section: HTMLElement): void {
    section.querySelectorAll<HTMLElement>('.rv-hidden').forEach((el) => {
      if (!ownsElement(section, el)) return;
      el.classList.remove('rv-hidden', 'rv-arrive');
    });
    section.querySelectorAll<HTMLElement>('[data-rv-resize]').forEach((el) => {
      if (!ownsElement(section, el)) return;
      el.style.scale = '';
      el.style.transformOrigin = '';
    });
    section.querySelectorAll<HTMLElement>('[data-rv-highlight="sweep"]').forEach((el) => {
      if (!ownsElement(section, el)) return;
      el.classList.remove('rv-unlit');
      el.classList.add('rv-lit');
    });
    section.querySelectorAll<HTMLElement>('[data-rv-count]').forEach((el) => {
      if (!ownsElement(section, el)) return;
      revealCountFinal(el);
    });
    section.querySelectorAll<HTMLElement>('[data-rv-type], h1, h2, h3, h4, p, li, a, button, span, figcaption').forEach((el) => {
      if (!ownsElement(section, el)) return;
      el.style.clipPath = '';
    });
    clearSectionOverlays(section);
  }

  function collectFullSectionPlan(section: HTMLElement): SectionPlan {
    const frames = Array.from(section.querySelectorAll<HTMLElement>('[data-rv-frame]')).filter((el) =>
      ownsElement(section, el)
    );
    const counts = Array.from(section.querySelectorAll<HTMLElement>('[data-rv-count]')).filter((el) =>
      ownsElement(section, el)
    );
    const highlights = Array.from(
      section.querySelectorAll<HTMLElement>('[data-rv-highlight="sweep"]')
    ).filter((el) => ownsElement(section, el));

    const seen = new Set<HTMLElement>();
    const claimedSubtree = new Set<HTMLElement>();
    const leaves: RevealLeaf[] = [];

    const addLeaf = (el: HTMLElement, compound: boolean): void => {
      if (seen.has(el) || claimedSubtree.has(el)) return;
      if (el.closest('[data-rv-skip], [aria-hidden="true"], svg, [data-rv-count]')) return;
      if (el.closest('.rv-layer, .rv-hands, .rv-slip')) return;
      if (isHiddenByClosedDetails(el)) return;
      if (el.matches('script, style, input, textarea, select, option')) return;

      const text = (el.textContent ?? '').trim();
      if (text.length === 0) return;
      if (text.length === 1 && !/[a-zA-Z0-9]/.test(text)) return;

      const { chars, slices } = buildTextSlices(el);
      if (chars.length === 0) return;

      seen.add(el);
      if (compound) {
        el.querySelectorAll<HTMLElement>('*').forEach((child) => claimedSubtree.add(child));
      }

      const leaf: RevealLeaf = {
        el,
        chars,
        rest: null,
        nodes: slices.map((s) => s.node),
        shown: 0,
        hand: true,
        framed: shouldFrameLeaf(el, chars.length),
        resizable: el.hasAttribute('data-rv-resize')
      };
      leafSliceMap.set(leaf, slices);
      leaves.push(leaf);
    };

    // Pass 1: Compound leaves (headings & explicit [data-rv-type] that may wrap <em>/<span>)
    section.querySelectorAll<HTMLElement>('h1, h2, h3, [data-rv-type]').forEach((el) => {
      if (!ownsElement(section, el)) return;
      addLeaf(el, true);
    });

    // Pass 2: Every granular leaf text element (eyebrows, paragraphs, buttons, captions, tags, metrics, links)
    section.querySelectorAll<HTMLElement>('*').forEach((el) => {
      if (!ownsElement(section, el)) return;
      if (el.children.length > 0) return;
      if (el.hasAttribute('data-rv-frame')) return;
      addLeaf(el, false);
    });

    return { section, frames, leaves, counts, highlights };
  }

  function partitionSectionUnits(section: HTMLElement): BuildUnit[] {
    const plan = collectFullSectionPlan(section);
    const topFrames = plan.frames.filter(
      (f) => !plan.frames.some((other) => other !== f && other.contains(f))
    );

    const bucketFor = (el: HTMLElement): HTMLElement | null => {
      return topFrames.find((f) => f === el || f.contains(el)) ?? null;
    };

    const buckets = new Map<HTMLElement | null, SectionPlan>();
    const getBucket = (key: HTMLElement | null): SectionPlan => {
      let b = buckets.get(key);
      if (!b) {
        b = { section, frames: [], leaves: [], counts: [], highlights: [] };
        buckets.set(key, b);
      }
      return b;
    };

    plan.frames.forEach((f) => getBucket(bucketFor(f)).frames.push(f));
    plan.leaves.forEach((l) => getBucket(bucketFor(l.el)).leaves.push(l));
    plan.counts.forEach((c) => getBucket(bucketFor(c)).counts.push(c));
    plan.highlights.forEach((h) => getBucket(bucketFor(h)).highlights.push(h));

    const units: BuildUnit[] = [];
    const isHero = section.hasAttribute('data-rv-hero');

    const headPlan = buckets.get(null);
    if (
      headPlan &&
      (headPlan.frames.length > 0 ||
        headPlan.leaves.length > 0 ||
        headPlan.counts.length > 0 ||
        headPlan.highlights.length > 0)
    ) {
      units.push({
        id: 'section-head',
        section,
        target: section,
        isSectionHead: true,
        isHero,
        plan: headPlan
      });
    }

    topFrames.forEach((frameEl, idx) => {
      const fPlan = buckets.get(frameEl);
      if (!fPlan) return;
      units.push({
        id: `frame-${idx}`,
        section,
        target: frameEl,
        isSectionHead: false,
        isHero,
        plan: fPlan
      });
    });

    return units;
  }

  function primePlan(plan: SectionPlan): void {
    for (const frameEl of plan.frames) {
      frameEl.classList.add('rv-hidden');
      frameEl.classList.remove('rv-arrive');
    }

    for (const hl of plan.highlights) {
      hl.classList.remove('rv-lit');
      hl.classList.add('rv-unlit');
    }

    for (const countEl of plan.counts) {
      if (!countEl.dataset.rvTarget) {
        const raw = (countEl.textContent ?? '').trim();
        countEl.dataset.rvTarget = countEl.dataset.rvCount || raw;
        countEl.dataset.rvFormat = countEl.dataset.rvCount || raw;
      }
      const prefix = countEl.dataset.rvPrefix ?? '';
      const suffix = countEl.dataset.rvSuffix ?? '';
      const template = countEl.dataset.rvFormat ?? '0';
      countEl.textContent = `${prefix}${formatCountValue(0, template)}${suffix}`;
    }

    for (const leaf of plan.leaves) {
      const slices = leafSliceMap.get(leaf) ?? [];
      if (leaf.resizable) {
        leaf.el.style.transformOrigin = '0 0';
        leaf.el.style.scale = String(MOTION_TIMING.headlineStartScale);
      }
      if (untypedHighlight && slices.length > 0) {
        const range = document.createRange();
        setRangeFromCharIndex(range, slices, 0);
        leaf.rest = range;
        activeRanges.add(range);
        untypedHighlight.add(range);
      } else {
        leaf.el.style.clipPath = 'inset(0 100% 0 0)';
      }
    }
  }

  function drawSectionGuides(section: HTMLElement, layer: HTMLElement, baseTime: number, job: BuildJob): void {
    if (sectionGuided.has(section)) return;
    sectionGuided.add(section);

    const container = section.querySelector<HTMLElement>('.mx-auto') ?? section;
    const sectionRect = section.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const cStyle = window.getComputedStyle(container);
    const padL = parseFloat(cStyle.paddingLeft) || 16;
    const padR = parseFloat(cStyle.paddingRight) || 16;
    const innerLeft = containerRect.left - sectionRect.left + padL;
    const innerRight = containerRect.right - sectionRect.left - padR;
    const fullH = Math.max(section.offsetHeight, 120);

    const guideSpecs: Array<{ x: number; y: number; vertical: boolean; span: number; delay: number }> = [
      { x: innerLeft, y: 0, vertical: true, span: fullH, delay: 0 },
      { x: innerRight, y: 0, vertical: true, span: fullH, delay: 140 }
    ];

    const firstHeading = Array.from(section.querySelectorAll<HTMLElement>('h1, h2')).find((el) =>
      ownsElement(section, el)
    );
    if (firstHeading) {
      const hr = firstHeading.getBoundingClientRect();
      guideSpecs.push({
        x: 0,
        y: Math.max(0, hr.top - sectionRect.top),
        vertical: false,
        span: Math.max(section.offsetWidth, 240),
        delay: 260
      });
    }

    const guideHand = handPool.acquire(
      { x: containerRect.left + padL, y: Math.max(24, sectionRect.top + 32) },
      baseTime
    );
    job.hands.add(guideHand);

    guideSpecs.forEach((spec) => {
      const guideEl = document.createElement('div');
      guideEl.className = spec.vertical ? 'rv-guide' : 'rv-guide rv-across';
      if (spec.vertical) {
        guideEl.style.left = `${spec.x}px`;
        guideEl.style.top = '0px';
        guideEl.style.height = '0px';
      } else {
        guideEl.style.left = '0px';
        guideEl.style.top = `${spec.y}px`;
        guideEl.style.width = '0px';
      }
      layer.append(guideEl);

      const gStart = baseTime + spec.delay;
      const gEnd = gStart + 580;

      scheduler.drive(gStart, gEnd, (p) => {
        const e = smoothEase(p);
        if (spec.vertical) {
          guideEl.style.height = `${Math.round(spec.span * Math.min(e * 1.12, 1))}px`;
        } else {
          guideEl.style.width = `${Math.round(spec.span * Math.min(e * 1.12, 1))}px`;
        }
        if (p >= 1) guideEl.classList.add('is-full');
      });

      scheduler.at(gEnd + 1400, () => {
        guideEl.style.opacity = '0';
      });
      scheduler.at(gEnd + 1400 + MOTION_TIMING.guideFadeMs, () => {
        guideEl.remove();
      });
    });

    const guideAnchor: Anchor = { kind: 'element', el: container, fx: 0.04, fy: 0.08 };
    const guideReady = handPool.moveHumanized(guideHand, guideAnchor, baseTime + 60, 20, 'cross');
    handPool.hold(guideHand, guideReady, guideReady + 500, 'cross', true);
  }

  function buildUnit(unit: BuildUnit): void {
    if (!enabled) {
      flushPlanVisuals(unit.plan);
      unitStates.set(unit.target, 'done');
      return;
    }
    const state = unitStates.get(unit.target);
    if (state === 'building' || state === 'done') return;

    const { section, plan, isHero } = unit;
    primePlan(plan);
    unitStates.set(unit.target, 'building');

    const job = scheduler.createJob();
    unitJobs.set(unit.target, job);
    const layer = getOrCreateLayer(section);

    scheduler.withJob(job, () => {
      let baseTime = performance.now() + MOTION_TIMING.revealDelayMs;

      if (isHero && !introOrbitDone) {
        introOrbitDone = true;
        const orbitAnchor =
          section.querySelector('[data-rv-orbit]') ?? section.querySelector('[data-rv-frame]');
        if (orbitAnchor) {
          baseTime = handPool.spawnIntroOrbit(orbitAnchor, performance.now());
        }
      }

      if (!sectionGuided.has(section)) {
        drawSectionGuides(section, layer, baseTime, job);
      }

      // 1. Cascading parent -> child frame drags (proportional to element diagonal)
      const frameEnd = new Map<HTMLElement, number>();
      const parentReady = (el: HTMLElement): number => {
        for (let i = plan.frames.length - 1; i >= 0; i--) {
          const candidate = plan.frames[i];
          if (candidate !== el && candidate.contains(el)) {
            return frameEnd.get(candidate) ?? baseTime;
          }
        }
        return baseTime;
      };

      plan.frames.forEach((frameEl, idx) => {
        const rect = frameEl.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) {
          frameEnd.set(frameEl, baseTime);
          scheduler.at(baseTime, () => frameEl.classList.remove('rv-hidden'));
          return;
        }

        const tStart = parentReady(frameEl) + (parentReady(frameEl) === baseTime ? Math.min(idx * 110, 440) : 65);
        const tl: Anchor = { kind: 'element', el: frameEl, fx: 0, fy: 0 };
        const br: Anchor = { kind: 'element', el: frameEl, fx: 1, fy: 1 };
        const hand = handPool.acquire(resolveAnchor(tl), tStart);
        job.hands.add(hand);

        const arrive = handPool.moveHumanized(
          hand,
          tl,
          tStart,
          Math.min(rect.width, rect.height, 48),
          'cross'
        );
        const dragStart = arrive + hesitationMs() * 0.6;
        const dragDur = frameDragDuration(rect.width, rect.height);
        const dragEnd = dragStart + dragDur;

        handPool.drag(hand, br, dragStart, dragEnd, 'cross', true);
        frameEnd.set(frameEl, dragEnd);

        const box = createFrameElement('default');
        box.style.opacity = '0';
        layer.append(box);

        scheduler.drive(dragStart, dragEnd, (p) => {
          const e = smoothEase(p);
          const sRect = section.getBoundingClientRect();
          const eRect = frameEl.getBoundingClientRect();
          box.style.opacity = '1';
          positionBox(box, eRect.left - sRect.left, eRect.top - sRect.top, eRect.width * e, eRect.height * e);
        });

        scheduler.at(dragEnd, () => {
          frameEl.classList.remove('rv-hidden');
          frameEl.classList.add('rv-arrive');
          box.classList.add('rv-leaving');
        });
        scheduler.at(dragEnd + MOTION_TIMING.frameFadeMs, () => {
          box.remove();
          frameEl.classList.remove('rv-arrive');
        });
      });

      let maxFinish = Math.max(baseTime + 900, ...frameEnd.values());

      // 2. Granular leaf-by-leaf typing waiting cleanly for its owning parent frame
      const bucketCounts = new Map<number, number>();
      plan.leaves.forEach((leaf) => {
        const anchorReady = parentReady(leaf.el);
        const ordinal = bucketCounts.get(anchorReady) ?? 0;
        bucketCounts.set(anchorReady, ordinal + 1);

        const isMainHeroTitle = isHero && leaf.el.tagName === 'H1';
        const allowTypo = isMainHeroTitle && leaf.chars.length > 24;
        const maxMs = isMainHeroTitle ? 2500 : MOTION_TIMING.plainMaxMs;
        const steps = buildTypingSchedule(
          leaf.chars,
          isMainHeroTitle ? MOTION_TIMING.charDelayMs : MOTION_TIMING.plainCharMs,
          allowTypo,
          maxMs
        );
        const stagger = Math.min(ordinal * MOTION_TIMING.plainStaggerMs, MOTION_TIMING.plainStaggerCapMs);
        const typeStart = anchorReady + 60 + stagger;
        const totalTypeMs = steps.at(-1)?.t ?? MOTION_TIMING.plainMinMs;

        const rect = leaf.el.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) {
          scheduler.at(typeStart, () => revealLeafFinal(leaf));
          return;
        }

        const textStartAnchor: Anchor = { kind: 'element', el: leaf.el, fx: 0, fy: 0.45 };
        const hand = handPool.acquire(resolveAnchor(textStartAnchor), typeStart);
        job.hands.add(hand);

        const arrive = handPool.moveHumanized(hand, textStartAnchor, typeStart, 22, 'ibeam');
        const actualStart = Math.max(arrive, typeStart);
        const actualEnd = actualStart + totalTypeMs;
        handPool.hold(hand, actualStart, actualEnd, 'ibeam', true);

        // Hero contention clash effect on main H1
        let clashEl: HTMLDivElement | null = null;
        if (isMainHeroTitle) {
          const rivalHand = handPool.acquire(
            resolveAnchor({ kind: 'element', el: leaf.el, fx: 0.86, fy: 0.24 }),
            actualStart + 580,
            [hand]
          );
          job.hands.add(rivalHand);
          const rivalArr = handPool.moveHumanized(
            rivalHand,
            { kind: 'element', el: leaf.el, fx: 0.92, fy: 0.22 },
            actualStart + 620,
            18,
            'arrow'
          );
          handPool.hold(rivalHand, rivalArr, rivalArr + 500, 'arrow', true);

          clashEl = createFrameElement('clash');
          clashEl.style.opacity = '0';
          layer.append(clashEl);

          scheduler.at(rivalArr, () => {
            if (!clashEl) return;
            const sRect = section.getBoundingClientRect();
            const r = leaf.el.getBoundingClientRect();
            positionBox(clashEl, r.left - sRect.left - 6, r.top - sRect.top - 4, r.width + 12, r.height + 8);
            clashEl.style.opacity = '1';
          });
          scheduler.at(rivalArr + 600, () => {
            clashEl?.remove();
          });
        }

        let textFrame: HTMLDivElement | null = null;
        if (leaf.framed) {
          textFrame = createFrameElement('text');
          textFrame.style.opacity = '0';
          layer.append(textFrame);
        }

        scheduler.drive(actualStart, actualEnd, (p, now) => {
          const elapsed = now - actualStart;
          let step = steps[0];
          for (let s = 0; s < steps.length; s++) {
            if (steps[s].t <= elapsed) step = steps[s];
            else break;
          }
          if (step && p < 1) {
            applyLeafProgress(leaf, step.n, step.extra);
          }
          if (textFrame) {
            const sRect = section.getBoundingClientRect();
            const r = leaf.el.getBoundingClientRect();
            textFrame.style.opacity = '1';
            positionBox(textFrame, r.left - sRect.left - 3, r.top - sRect.top - 2, r.width + 6, r.height + 4);
          }
        });

        scheduler.at(actualEnd, () => {
          applyLeafProgress(leaf, leaf.chars.length, '');
          if (leaf.rest && untypedHighlight) {
            untypedHighlight.delete(leaf.rest);
            activeRanges.delete(leaf.rest);
            leaf.rest = null;
          }
          leaf.el.style.clipPath = '';
        });

        let leafDoneAt = actualEnd;
        if (leaf.resizable) {
          const resizeStart = actualEnd + 160;
          const resizeEnd = resizeStart + MOTION_TIMING.resizeMs;
          const brAnchor: Anchor = { kind: 'element', el: leaf.el, fx: 1, fy: 1 };
          handPool.drag(hand, brAnchor, resizeStart, resizeEnd, 'resize', true);

          scheduler.drive(resizeStart, resizeEnd, (p) => {
            const e = smoothEase(p);
            const curScale =
              MOTION_TIMING.headlineStartScale + (1 - MOTION_TIMING.headlineStartScale) * e;
            leaf.el.style.scale = p >= 1 ? '' : curScale.toFixed(4);
            if (p >= 1) leaf.el.style.transformOrigin = '';
            if (textFrame) {
              const sRect = section.getBoundingClientRect();
              const r = leaf.el.getBoundingClientRect();
              positionBox(textFrame, r.left - sRect.left - 3, r.top - sRect.top - 2, r.width + 6, r.height + 4);
            }
          });
          leafDoneAt = resizeEnd;
        }

        scheduler.at(leafDoneAt + 240, () => {
          textFrame?.classList.add('rv-leaving');
        });
        scheduler.at(leafDoneAt + 240 + MOTION_TIMING.textFrameFadeMs, () => {
          textFrame?.remove();
        });

        maxFinish = Math.max(maxFinish, leafDoneAt + 340);
      });

      // 3. Count-up numbers
      plan.counts.forEach((countEl, idx) => {
        const target = Number(countEl.dataset.rvTarget ?? '0');
        const template = countEl.dataset.rvFormat ?? '0';
        const prefix = countEl.dataset.rvPrefix ?? '';
        const suffix = countEl.dataset.rvSuffix ?? '';
        if (Number.isNaN(target)) return;
        const t0 = parentReady(countEl) + 140 + idx * 120;
        const t1 = t0 + MOTION_TIMING.countMs;
        scheduler.drive(t0, t1, (p) => {
          const e = smoothEase(p);
          countEl.textContent = `${prefix}${formatCountValue(p >= 1 ? target : target * e, template)}${suffix}`;
        });
        maxFinish = Math.max(maxFinish, t1);
      });

      // 4. Highlight sweeps (after leaf finishes typing)
      plan.highlights.forEach((hl, idx) => {
        const delay = Math.min(idx * MOTION_TIMING.highlightStaggerMs, MOTION_TIMING.highlightCapMs);
        const insideLeaf = Boolean(hl.closest('h1, h2, h3, [data-rv-type]'));
        const t0 = insideLeaf
          ? Math.max(baseTime + 260, maxFinish - 380) + delay
          : parentReady(hl) + 220 + delay;
        scheduler.at(t0, () => {
          hl.classList.remove('rv-unlit');
          hl.classList.add('rv-lit');
        });
        maxFinish = Math.max(maxFinish, t0 + MOTION_TIMING.highlightSweepMs);
      });

      // 5. Finalize unit
      scheduler.at(maxFinish, () => {
        plan.leaves.forEach(revealLeafFinal);
        unitStates.set(unit.target, 'done');
        unitJobs.delete(unit.target);

        const allDone = observedTargets.every((el) => unitStates.get(el) === 'done');
        if (allDone && !pointerOrbitTriggered) {
          pointerOrbitTriggered = true;
          handPool.tryStartPointerOrbit(performance.now());
        }
      });
    });

    scheduler.wake();
    emitStatus();
  }

  function flushAll(): void {
    for (const [target, job] of [...unitJobs.entries()]) {
      scheduler.flushJob(job);
      unitJobs.delete(target);
      const unit = unitMap.get(target);
      if (unit) flushPlanVisuals(unit.plan);
      unitStates.set(target, 'done');
    }
    observedSections.forEach(flushSectionVisuals);
    observedTargets.forEach((t) => unitStates.set(t, 'done'));
    document.querySelectorAll('.rv-slip').forEach((el) => el.remove());
    if (untypedHighlight) {
      for (const r of activeRanges) untypedHighlight.delete(r);
      activeRanges.clear();
    }
    handPool.reset();
    emitStatus();
  }

  function disconnectObserver(): void {
    buildObserver?.disconnect();
    buildObserver = null;
    flushObserver?.disconnect();
    flushObserver = null;
  }

  function observe(root: HTMLElement): void {
    observedRoot = root;
    disconnectObserver();
    observedSections = Array.from(root.querySelectorAll<HTMLElement>('[data-rv-section]'));
    unitMap.clear();
    observedTargets = [];

    observedSections.forEach((section) => {
      const units = partitionSectionUnits(section);
      units.forEach((unit) => {
        unitMap.set(unit.target, unit);
        observedTargets.push(unit.target);
      });
    });

    if (!enabled) {
      observedSections.forEach(flushSectionVisuals);
      observedTargets.forEach((t) => unitStates.set(t, 'done'));
      emitStatus();
      return;
    }

    waitFonts().then(() => {
      if (!enabled || observedRoot !== root) return;

      buildObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const target = entry.target as HTMLElement;
            const unit = unitMap.get(target);
            buildObserver?.unobserve(target);
            if (unit) buildUnit(unit);
          }
        },
        { rootMargin: '0px 0px -12% 0px', threshold: 0 }
      );

      flushObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) continue;
            const target = entry.target as HTMLElement;
            if (unitStates.get(target) === 'building' && isFullyOutOfView(target)) {
              const job = unitJobs.get(target);
              if (job) {
                scheduler.flushJob(job);
                unitJobs.delete(target);
              }
              const unit = unitMap.get(target);
              if (unit) flushPlanVisuals(unit.plan);
              unitStates.set(target, 'done');
              flushObserver?.unobserve(target);
            }
          }
        },
        { rootMargin: '40px 0px 40px 0px', threshold: 0 }
      );

      for (const target of observedTargets) {
        if (unitStates.get(target) === 'done') continue;
        const unit = unitMap.get(target);
        if (!unit) continue;
        if (isClearlyInViewport(target)) {
          buildUnit(unit);
          flushObserver.observe(target);
        } else {
          buildObserver.observe(target);
          flushObserver.observe(target);
        }
      }
    });
  }

  function replay(root: HTMLElement): void {
    enabled = true;
    introOrbitDone = false;
    pointerOrbitTriggered = false;
    scheduler.clear();
    handPool.reset();
    document.querySelectorAll('.rv-slip').forEach((el) => el.remove());
    for (const r of activeRanges) {
      untypedHighlight?.delete(r);
    }
    activeRanges.clear();
    unitJobs.clear();
    unitStates.clear();
    observedSections.forEach(clearSectionOverlays);
    observe(root);
    emitStatus();
  }

  function setEnabled(next: boolean, root: HTMLElement | null): void {
    enabled = next;
    if (!next) {
      disconnectObserver();
      scheduler.clear();
      flushAll();
    } else if (root) {
      replay(root);
    }
    emitStatus();
  }

  function handleScroll(): void {
    handPool.markScroll(performance.now());
  }

  function handlePointerMove(x: number, y: number): void {
    handPool.markPointer({ x, y }, performance.now());
  }

  function getStatus(): ChoreographyStatus {
    return {
      enabled,
      activeHands: handPool.active.length,
      reducedMotion: prefersReducedMotion()
    };
  }

  function destroy(): void {
    disconnectObserver();
    scheduler.clear();
    flushAll();
    if (highlightRegistry && untypedHighlight) {
      untypedHighlight.clear();
      highlightRegistry.delete('rv-untyped');
    }
    observedSections = [];
    observedTargets = [];
    unitMap.clear();
    observedRoot = null;
  }

  return {
    observe,
    replay,
    setEnabled,
    flushAll,
    handleScroll,
    handlePointerMove,
    getStatus,
    destroy
  };
}

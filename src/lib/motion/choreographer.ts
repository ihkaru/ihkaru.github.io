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
  return r.top < vh * 0.82 && r.bottom > vh * 0.14;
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

  const sectionJobs = new Map<HTMLElement, BuildJob>();
  const sectionStates = new Map<HTMLElement, 'pending' | 'building' | 'done'>();
  const sectionLayers = new Map<HTMLElement, HTMLElement>();
  const leafSliceMap = new WeakMap<RevealLeaf, TextNodeSlice[]>();
  const leafSlipMap = new WeakMap<RevealLeaf, HTMLSpanElement>();
  const activeRanges = new Set<Range>();
  let observedSections: HTMLElement[] = [];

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

  function ownsElement(section: HTMLElement, el: Element): boolean {
    return el.closest('[data-rv-section]') === section;
  }

  function flushSectionVisuals(section: HTMLElement): void {
    section.querySelectorAll<HTMLElement>('.rv-hidden').forEach((el) => {
      if (!ownsElement(section, el)) return;
      el.classList.remove('rv-hidden');
      el.classList.remove('rv-arrive');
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
    section.querySelectorAll<HTMLElement>('[data-rv-type], h1, h2').forEach((el) => {
      if (!ownsElement(section, el)) return;
      el.style.clipPath = '';
    });
    clearSectionOverlays(section);
    sectionStates.set(section, 'done');
  }

  function collectPlan(section: HTMLElement): SectionPlan {
    const frames = Array.from(section.querySelectorAll<HTMLElement>('[data-rv-frame]')).filter((el) =>
      ownsElement(section, el)
    );
    const counts = Array.from(section.querySelectorAll<HTMLElement>('[data-rv-count]')).filter((el) =>
      ownsElement(section, el)
    );
    const highlights = Array.from(
      section.querySelectorAll<HTMLElement>('[data-rv-highlight="sweep"]')
    ).filter((el) => ownsElement(section, el));

    const candidateLeaves = Array.from(
      section.querySelectorAll<HTMLElement>('h1, h2, [data-rv-type]')
    ).filter((el) => ownsElement(section, el));
    const leaves: RevealLeaf[] = [];
    const seen = new Set<HTMLElement>();

    for (const el of candidateLeaves) {
      if (seen.has(el)) continue;
      if (el.closest('[data-rv-skip]')) continue;
      seen.add(el);
      const { chars, slices } = buildTextSlices(el);
      if (chars.length === 0) continue;
      const leaf: RevealLeaf = {
        el,
        chars,
        rest: null,
        nodes: slices.map((s) => s.node),
        shown: 0,
        hand: true,
        framed: el.matches('[data-rv-frame-text]') || el.tagName === 'H1' || el.tagName === 'H2',
        resizable: el.hasAttribute('data-rv-resize')
      };
      leafSliceMap.set(leaf, slices);
      leaves.push(leaf);
    }

    return { section, frames, leaves, counts, highlights };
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

  function buildSection(section: HTMLElement): void {
    if (!enabled) {
      flushSectionVisuals(section);
      return;
    }
    const state = sectionStates.get(section);
    if (state === 'building' || state === 'done') return;

    const plan = collectPlan(section);
    primePlan(plan);
    sectionStates.set(section, 'building');

    const job = scheduler.createJob();
    sectionJobs.set(section, job);
    const layer = getOrCreateLayer(section);
    const isHero = section.hasAttribute('data-rv-hero');

    scheduler.withJob(job, () => {
      let baseTime = performance.now() + MOTION_TIMING.revealDelayMs;

      if (isHero && !introOrbitDone) {
        introOrbitDone = true;
        const orbitAnchor = section.querySelector('[data-rv-orbit]') ?? section.querySelector('[data-rv-frame]');
        if (orbitAnchor) {
          baseTime = handPool.spawnIntroOrbit(orbitAnchor, performance.now());
        }
      }

      // 1. Vermilion snap guides along container edges + first heading top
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

      const firstHeading = plan.leaves[0]?.el;
      if (firstHeading) {
        const hr = firstHeading.getBoundingClientRect();
        guideSpecs.push({
          x: 0,
          y: Math.max(0, hr.top - sectionRect.top),
          vertical: false,
          span: Math.max(section.offsetWidth, 240),
          delay: 280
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
        const gEnd = gStart + 620;

        scheduler.drive(gStart, gEnd, (p) => {
          const e = smoothEase(p);
          if (spec.vertical) {
            guideEl.style.height = `${Math.round(spec.span * Math.min(e * 1.12, 1))}px`;
          } else {
            guideEl.style.width = `${Math.round(spec.span * Math.min(e * 1.12, 1))}px`;
          }
          if (p >= 1) guideEl.classList.add('is-full');
        });

        scheduler.at(gEnd + 1500, () => {
          guideEl.style.opacity = '0';
        });
        scheduler.at(gEnd + 1500 + MOTION_TIMING.guideFadeMs, () => {
          guideEl.remove();
        });
      });

      const guideAnchor: Anchor = {
        kind: 'element',
        el: container,
        fx: 0.04,
        fy: 0.08
      };
      const guideReady = handPool.moveHumanized(guideHand, guideAnchor, baseTime + 80, 20, 'cross');
      handPool.hold(guideHand, guideReady, guideReady + 540, 'cross', true);

      // 2. Selection frames dragged around [data-rv-frame] elements
      let frameCursor = baseTime + 120;
      plan.frames.forEach((frameEl, idx) => {
        const tStart = frameCursor + idx * 280;
        const targetPt = resolveAnchor({ kind: 'element', el: frameEl, fx: 0, fy: 0 });
        const hand = handPool.acquire(targetPt, tStart, isHero && idx === 0 ? [guideHand] : []);
        job.hands.add(hand);

        const tl: Anchor = { kind: 'element', el: frameEl, fx: 0, fy: 0 };
        const br: Anchor = { kind: 'element', el: frameEl, fx: 1, fy: 1 };
        const arrive = handPool.moveHumanized(hand, tl, tStart, 18, 'cross');
        const dragStart = arrive + hesitationMs() * 0.8;
        const dragEnd = dragStart + 680;

        handPool.drag(hand, br, dragStart, dragEnd, 'cross', true);

        const box = createFrameElement('default');
        box.style.opacity = '0';
        layer.append(box);

        scheduler.drive(dragStart, dragEnd, (p) => {
          const e = smoothEase(p);
          const sRect = section.getBoundingClientRect();
          const eRect = frameEl.getBoundingClientRect();
          const x = eRect.left - sRect.left;
          const y = eRect.top - sRect.top;
          box.style.opacity = '1';
          positionBox(box, x, y, eRect.width * e, eRect.height * e);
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

      // 3. Typing leaves + live selection box + optional contention clash + resize drag
      let leafCursor = baseTime + (isHero ? 160 : 240);
      let maxFinish = baseTime + 1100;

      plan.leaves.forEach((leaf, idx) => {
        const allowTypo = isHero && idx === 0 && leaf.chars.length > 24;
        const maxMs = isHero && idx === 0 ? 2600 : MOTION_TIMING.plainMaxMs;
        const steps = buildTypingSchedule(
          leaf.chars,
          idx === 0 ? MOTION_TIMING.charDelayMs : MOTION_TIMING.plainCharMs,
          allowTypo,
          maxMs
        );
        const typeStart = leafCursor + idx * MOTION_TIMING.plainStaggerMs;
        const totalTypeMs = steps.at(-1)?.t ?? MOTION_TIMING.plainMinMs;

        const leadPt = resolveAnchor({ kind: 'element', el: leaf.el, fx: 0, fy: 0.45 });
        const hand = handPool.acquire(leadPt, typeStart);
        job.hands.add(hand);

        const textStartAnchor: Anchor = { kind: 'element', el: leaf.el, fx: 0, fy: 0.45 };
        const arrive = handPool.moveHumanized(hand, textStartAnchor, typeStart, 22, 'ibeam');
        const actualStart = Math.max(arrive, typeStart);
        const actualEnd = actualStart + totalTypeMs;
        handPool.hold(hand, actualStart, actualEnd, 'ibeam', true);

        // Hero contention clash effect: second collaborator briefly grabs the same box
        let clashEl: HTMLDivElement | null = null;
        if (isHero && idx === 0) {
          const rivalHand = handPool.acquire(
            resolveAnchor({ kind: 'element', el: leaf.el, fx: 0.85, fy: 0.25 }),
            actualStart + 620,
            [hand]
          );
          job.hands.add(rivalHand);
          const rivalArr = handPool.moveHumanized(
            rivalHand,
            { kind: 'element', el: leaf.el, fx: 0.92, fy: 0.22 },
            actualStart + 660,
            18,
            'arrow'
          );
          handPool.hold(rivalHand, rivalArr, rivalArr + 520, 'arrow', true);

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
          scheduler.at(rivalArr + 620, () => {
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
            positionBox(textFrame, r.left - sRect.left - 4, r.top - sRect.top - 3, r.width + 8, r.height + 6);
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
          const resizeStart = actualEnd + 180;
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
              positionBox(textFrame, r.left - sRect.left - 4, r.top - sRect.top - 3, r.width + 8, r.height + 6);
            }
          });
          leafDoneAt = resizeEnd;
        }

        scheduler.at(leafDoneAt + 280, () => {
          textFrame?.classList.add('rv-leaving');
        });
        scheduler.at(leafDoneAt + 280 + MOTION_TIMING.textFrameFadeMs, () => {
          textFrame?.remove();
        });

        maxFinish = Math.max(maxFinish, leafDoneAt + 420);
        leafCursor = Math.min(leafCursor + 260, baseTime + MOTION_TIMING.plainStaggerCapMs);
      });

      // 4. Count-up numbers
      plan.counts.forEach((countEl, idx) => {
        const target = Number(countEl.dataset.rvTarget ?? '0');
        const template = countEl.dataset.rvFormat ?? '0';
        const prefix = countEl.dataset.rvPrefix ?? '';
        const suffix = countEl.dataset.rvSuffix ?? '';
        if (Number.isNaN(target)) return;
        const t0 = baseTime + 180 + idx * 120;
        const t1 = t0 + MOTION_TIMING.countMs;
        scheduler.drive(t0, t1, (p) => {
          const e = smoothEase(p);
          const value = target * e;
          countEl.textContent = `${prefix}${formatCountValue(p >= 1 ? target : value, template)}${suffix}`;
        });
        maxFinish = Math.max(maxFinish, t1);
      });

      // 5. Highlight sweeps (start right after containing leaf finishes typing)
      plan.highlights.forEach((hl, idx) => {
        const delay = Math.min(idx * MOTION_TIMING.highlightStaggerMs, MOTION_TIMING.highlightCapMs);
        const insideLeaf = Boolean(hl.closest('h1, h2, [data-rv-type]'));
        const t0 = insideLeaf ? Math.max(baseTime + 260, maxFinish - 360) + delay : baseTime + 260 + delay;
        scheduler.at(t0, () => {
          hl.classList.remove('rv-unlit');
          hl.classList.add('rv-lit');
        });
        maxFinish = Math.max(maxFinish, t0 + MOTION_TIMING.highlightSweepMs);
      });

      // 6. Complete section cleanly
      scheduler.at(maxFinish, () => {
        plan.leaves.forEach(revealLeafFinal);
        sectionStates.set(section, 'done');
        sectionJobs.delete(section);

        const allDone = observedSections.every((sec) => sectionStates.get(sec) === 'done');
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
    for (const [section, job] of [...sectionJobs.entries()]) {
      scheduler.flushJob(job);
      sectionJobs.delete(section);
      flushSectionVisuals(section);
    }
    for (const section of observedSections) {
      flushSectionVisuals(section);
    }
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

    if (!enabled) {
      observedSections.forEach(flushSectionVisuals);
      emitStatus();
      return;
    }

    waitFonts().then(() => {
      if (!enabled || observedRoot !== root) return;

      // Trigger strictly once a section enters at least 18% up from the bottom edge
      buildObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const section = entry.target as HTMLElement;
            buildObserver?.unobserve(section);
            buildSection(section);
          }
        },
        { rootMargin: '0px 0px -18% 0px', threshold: 0 }
      );

      // Flush only when a still-building section leaves the actual viewport completely
      flushObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) continue;
            const section = entry.target as HTMLElement;
            if (sectionStates.get(section) === 'building' && isFullyOutOfView(section)) {
              const job = sectionJobs.get(section);
              if (job) {
                scheduler.flushJob(job);
                sectionJobs.delete(section);
              }
              flushSectionVisuals(section);
              flushObserver?.unobserve(section);
            }
          }
        },
        { rootMargin: '40px 0px 40px 0px', threshold: 0 }
      );

      for (const section of observedSections) {
        const state = sectionStates.get(section);
        if (state === 'done') continue;
        if (isClearlyInViewport(section)) {
          buildSection(section);
          flushObserver.observe(section);
        } else {
          buildObserver.observe(section);
          flushObserver.observe(section);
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
    for (const r of activeRanges) {
      untypedHighlight?.delete(r);
    }
    activeRanges.clear();
    sectionJobs.clear();
    observedSections.forEach((sec) => {
      clearSectionOverlays(sec);
      sectionStates.delete(sec);
    });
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

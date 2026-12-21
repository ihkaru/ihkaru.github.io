import type { BuildJob, ScheduledDriver, ScheduledEvent } from './types';

export class FrameScheduler {
  private events: ScheduledEvent[] = [];
  private drivers: ScheduledDriver[] = [];
  private rafId: number | null = null;
  private currentJob: BuildJob | null = null;
  private onTick: (now: number) => boolean;

  constructor(onTick: (now: number) => boolean) {
    this.onTick = onTick;
  }

  public createJob(): BuildJob {
    return { events: new Set(), drivers: new Set(), hands: new Set() };
  }

  public withJob<T>(job: BuildJob, fn: () => T): T {
    const prev = this.currentJob;
    this.currentJob = job;
    try {
      return fn();
    } finally {
      this.currentJob = prev;
    }
  }

  public at(timeMs: number, fn: () => void): void {
    const ev: ScheduledEvent = { t: timeMs, fn, job: this.currentJob };
    this.events.push(ev);
    this.currentJob?.events.add(ev);
    this.wake();
  }

  public drive(t0: number, t1: number, fn: (progress: number, now: number) => void): void {
    const drv: ScheduledDriver = { t0, t1, fn, job: this.currentJob };
    this.drivers.push(drv);
    this.currentJob?.drivers.add(drv);
    this.wake();
  }

  public flushJob(job: BuildJob): void {
    const now = performance.now();
    for (const drv of job.drivers) {
      const idx = this.drivers.indexOf(drv);
      if (idx >= 0) this.drivers.splice(idx, 1);
      drv.fn(1, now);
    }
    job.drivers.clear();

    const ordered = [...job.events].sort((a, b) => a.t - b.t);
    for (const ev of ordered) {
      const idx = this.events.indexOf(ev);
      if (idx >= 0) this.events.splice(idx, 1);
    }
    job.events.clear();
    for (const ev of ordered) {
      ev.fn();
    }
  }

  public wake(): void {
    if (this.rafId !== null) return;
    this.rafId = requestAnimationFrame(this.loop);
  }

  public clear(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.events = [];
    this.drivers = [];
    this.currentJob = null;
  }

  private loop = (now: number): void => {
    this.rafId = null;

    for (let i = this.events.length - 1; i >= 0; i--) {
      if (this.events[i].t > now) continue;
      const ev = this.events[i];
      this.events.splice(i, 1);
      ev.job?.events.delete(ev);
      ev.fn();
    }

    for (let i = this.drivers.length - 1; i >= 0; i--) {
      const drv = this.drivers[i];
      if (now < drv.t0) continue;
      const progress = Math.min((now - drv.t0) / Math.max(drv.t1 - drv.t0, 1), 1);
      drv.fn(progress, now);
      if (progress >= 1) {
        this.drivers.splice(i, 1);
        drv.job?.drivers.delete(drv);
      }
    }

    const keepRunning = this.onTick(now);
    if (this.events.length > 0 || this.drivers.length > 0 || keepRunning) {
      this.rafId = requestAnimationFrame(this.loop);
    }
  };
}

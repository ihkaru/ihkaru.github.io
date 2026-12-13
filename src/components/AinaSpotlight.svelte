<script lang="ts">
  import type { ProjectItem, Locale } from '../types/portfolio';
  import {
    Terminal, Sparkles, Github, ArrowUpRight, CheckCircle2, Bot,
    ChevronLeft, ChevronRight, Maximize2, X
  } from 'lucide-svelte';

  interface Props {
    project: ProjectItem;
    locale: Locale;
    onOpenModal: (project: ProjectItem) => void;
  }

  let { project, locale, onOpenModal }: Props = $props();

  let activeShotIdx = $state(0);
  let lightboxOpen = $state(false);

  const shots = $derived(project.screenshots ?? []);
  const currentShot = $derived(shots[activeShotIdx] ?? null);

  function prev() {
    if (shots.length === 0) return;
    activeShotIdx = (activeShotIdx - 1 + shots.length) % shots.length;
  }

  function next() {
    if (shots.length === 0) return;
    activeShotIdx = (activeShotIdx + 1) % shots.length;
  }
</script>

<section class="py-12 border-b border-neutral-900 bg-gradient-to-b from-neutral-950 via-neutral-900/20 to-neutral-950">
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <!-- Header Flagship Tag -->
    <div class="flex items-center justify-between pb-6">
      <div class="flex items-center gap-2">
        <span class="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-mono font-medium text-emerald-400">
          <Sparkles class="h-3.5 w-3.5" />
          {locale === 'id' ? 'Bukti Produksi Nyata (Flagship)' : 'Live Production Flagship'}
        </span>
        <span class="font-mono text-xs text-neutral-500">priority: #1</span>
      </div>
      <span class="font-mono text-xs text-neutral-400">Pure Rust • WhatsApp AI</span>
    </div>

    <!-- Main Card Body -->
    <div class="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 sm:p-8 shadow-xl transition-all hover:border-neutral-700/80">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        <!-- Left: Business Problem & Technical Proof -->
        <div class="lg:col-span-6 space-y-5">
          <div class="space-y-2">
            <h2 class="text-2xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-3">
              <Bot class="h-8 w-8 text-emerald-400 shrink-0" />
              <span>{project.title}</span>
            </h2>
            <p class="text-base sm:text-lg text-emerald-400 font-mono font-medium">
              {locale === 'id' ? 'Asisten AI Rekan Kerja Mandiri di WhatsApp' : 'Self-Hosted Agentic AI Co-Worker in WhatsApp'}
            </p>
          </div>

          {#if project.businessImpact}
            <div class="rounded-xl border border-emerald-500/25 bg-emerald-950/20 p-4 space-y-1">
              <div class="font-mono text-[11px] uppercase tracking-wider text-emerald-400 font-semibold">
                {locale === 'id' ? 'Masalah Bisnis yang Diselesaikan' : 'Business Problem Solved'}
              </div>
              <p class="text-sm text-neutral-200 font-reading leading-relaxed">
                {project.businessImpact[locale]}
              </p>
            </div>
          {/if}

          <!-- Metrics Row -->
          <div class="grid grid-cols-3 gap-3">
            {#each project.metrics as metric}
              <div class="rounded-xl border border-neutral-800 bg-neutral-950/70 p-3 space-y-1">
                <div class="font-mono text-xs text-neutral-400">{metric.label}</div>
                <div class="text-lg sm:text-xl font-bold text-white font-mono">{metric.value}</div>
                {#if metric.description}
                  <div class="text-[11px] text-neutral-500 truncate" title={metric.description}>{metric.description}</div>
                {/if}
              </div>
            {/each}
          </div>

          <!-- Feature Bullets -->
          <ul class="space-y-2 text-xs sm:text-sm text-neutral-300">
            {#each project.highlights[locale] as highlight}
              <li class="flex items-start gap-2.5">
                <CheckCircle2 class="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{highlight}</span>
              </li>
            {/each}
          </ul>

          <!-- Action Buttons -->
          <div class="flex flex-wrap items-center gap-3 pt-2">
            <button
              onclick={() => onOpenModal(project)}
              class="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 font-sans text-sm font-semibold text-neutral-950 hover:bg-emerald-400 transition-colors cursor-pointer min-h-[44px]"
            >
              <Terminal class="h-4 w-4" />
              <span>{locale === 'id' ? 'Lihat Semua Bukti & Arsitektur' : 'Explore Proof & Architecture'}</span>
            </button>

            {#if project.repoUrl}
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-800/60 px-4 py-2.5 font-mono text-sm text-neutral-200 hover:border-neutral-600 hover:text-white transition-colors min-h-[44px]"
              >
                <Github class="h-4 w-4" />
                <span>GitHub Repository</span>
                <ArrowUpRight class="h-3.5 w-3.5 text-neutral-400" />
              </a>
            {/if}
          </div>
        </div>

        <!-- Right: Real Production Screenshot Gallery -->
        <div class="lg:col-span-6 rounded-xl border border-neutral-800 bg-neutral-950 overflow-hidden shadow-inner">
          <div class="flex items-center justify-between border-b border-neutral-800 bg-neutral-900/80 px-4 py-2.5 text-xs font-mono text-neutral-400">
            <span>{locale === 'id' ? 'Tangkapan Layar Produksi Asli' : 'Real Production Screenshots'}</span>
            <span class="text-emerald-400 font-semibold">{activeShotIdx + 1} / {shots.length}</span>
          </div>

          {#if currentShot}
            <div class="relative bg-neutral-900/40 h-[340px] sm:h-[400px] flex items-center justify-center overflow-hidden">
              <img
                src={currentShot.src}
                alt={currentShot.caption[locale]}
                class="w-full h-full object-contain bg-neutral-950"
              />

              <button
                type="button"
                onclick={() => (lightboxOpen = true)}
                class="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-neutral-950/90 border border-neutral-700 px-3 py-1.5 text-xs font-mono text-neutral-200 hover:text-white hover:border-emerald-500/60 cursor-pointer min-h-[38px]"
                aria-label="Perbesar tangkapan layar"
              >
                <Maximize2 class="h-3.5 w-3.5 text-emerald-400" />
                <span>{locale === 'id' ? 'Zoom' : 'Zoom'}</span>
              </button>

              {#if shots.length > 1}
                <button
                  type="button"
                  onclick={prev}
                  class="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-neutral-950/85 border border-neutral-700 text-neutral-200 hover:text-white flex items-center justify-center cursor-pointer"
                  aria-label="Sebelumnya"
                >
                  <ChevronLeft class="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onclick={next}
                  class="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-neutral-950/85 border border-neutral-700 text-neutral-200 hover:text-white flex items-center justify-center cursor-pointer"
                  aria-label="Berikutnya"
                >
                  <ChevronRight class="h-5 w-5" />
                </button>
              {/if}
            </div>

            <div class="p-3.5 border-t border-neutral-800 space-y-3 bg-neutral-900/50">
              <p class="text-xs sm:text-sm text-neutral-200 leading-relaxed">
                {currentShot.caption[locale]}
              </p>

              <!-- Thumbnail Strip -->
              {#if shots.length > 1}
                <div class="flex items-center gap-2 overflow-x-auto pb-1">
                  {#each shots as shot, i}
                    <button
                      type="button"
                      onclick={() => (activeShotIdx = i)}
                      class="shrink-0 h-12 w-16 rounded-lg overflow-hidden border-2 transition-all cursor-pointer {activeShotIdx === i ? 'border-emerald-400' : 'border-neutral-800 opacity-60 hover:opacity-100'}"
                      aria-label={`Pilih screenshot ${i + 1}`}
                    >
                      <img src={shot.src} alt="" class="h-full w-full object-cover" />
                    </button>
                  {/each}
                </div>
              {/if}
            </div>
          {/if}
        </div>

      </div>
    </div>
  </div>
</section>

{#if lightboxOpen && currentShot}
  <div
    class="fixed inset-0 z-[70] bg-black/92 flex flex-col items-center justify-center p-4 sm:p-8"
    role="dialog"
    aria-modal="true"
    tabindex="-1"
    onkeydown={(e) => e.key === 'Escape' && (lightboxOpen = false)}
  >
    <button
      type="button"
      onclick={() => (lightboxOpen = false)}
      class="absolute inset-0 w-full h-full cursor-default"
      aria-label="Tutup pratinjau"
    ></button>
    <button
      type="button"
      onclick={() => (lightboxOpen = false)}
      class="absolute top-4 right-4 z-10 h-11 w-11 rounded-full bg-neutral-900 border border-neutral-700 text-neutral-200 hover:text-white flex items-center justify-center cursor-pointer"
      aria-label="Tutup"
    >
      <X class="h-5 w-5" />
    </button>
    <img
      src={currentShot.src}
      alt={currentShot.caption[locale]}
      class="relative z-10 max-h-[82vh] max-w-[94vw] rounded-xl border border-neutral-800 object-contain shadow-2xl"
    />
    <p class="relative z-10 mt-3 text-xs sm:text-sm text-neutral-300 text-center max-w-2xl">
      {currentShot.caption[locale]}
    </p>
  </div>
{/if}

<script lang="ts">
  import type { ProjectItem, Locale } from '../types/portfolio';
  import { Globe, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-svelte';

  interface Props {
    project: ProjectItem;
    locale: Locale;
    isModal?: boolean;
  }

  let { project, locale, isModal = false }: Props = $props();

  let activeIndex = $state(0);
  let lightboxOpen = $state(false);

  $effect(() => {
    // Reset index when switching projects
    project.id;
    activeIndex = 0;
    lightboxOpen = false;
  });

  const shots = $derived(project.screenshots ?? []);
  const currentShot = $derived(shots[activeIndex] ?? null);

  function prevShot(e: Event) {
    e.stopPropagation();
    if (shots.length === 0) return;
    activeIndex = (activeIndex - 1 + shots.length) % shots.length;
  }

  function nextShot(e: Event) {
    e.stopPropagation();
    if (shots.length === 0) return;
    activeIndex = (activeIndex + 1) % shots.length;
  }
</script>

<div class="w-full rounded-xl border border-neutral-800 bg-neutral-950 overflow-hidden shadow-inner text-neutral-300">
  <!-- Browser Frame Window Topbar -->
  <div class="flex items-center justify-between border-b border-neutral-800 bg-neutral-900/90 px-3.5 py-2 text-xs font-mono">
    <div class="flex items-center gap-1.5">
      <span class="h-2.5 w-2.5 rounded-full bg-neutral-700/80"></span>
      <span class="h-2.5 w-2.5 rounded-full bg-neutral-700/80"></span>
      <span class="h-2.5 w-2.5 rounded-full bg-neutral-700/80"></span>
      <span class="ml-2 text-[11px] text-neutral-400 font-sans hidden sm:inline">
        {project.title}
      </span>
    </div>

    <div class="flex items-center gap-1.5 rounded-md border border-neutral-800 bg-neutral-950 px-2.5 py-0.5 text-[11px] text-neutral-400">
      <Globe class="h-3 w-3 text-emerald-400" />
      <span class="truncate max-w-[160px] sm:max-w-none">
        {project.liveUrl ? project.liveUrl.replace('https://', '') : `${project.slug}.dvlpid.my.id`}
      </span>
    </div>

    <span class="font-mono text-[10px] text-emerald-400/90 font-semibold uppercase">
      {project.category}
    </span>
  </div>

  <!-- Real Screenshot Stage -->
  {#if currentShot}
    <div class="relative bg-neutral-950">
      <div class="relative overflow-hidden {isModal ? 'h-[260px] sm:h-[340px]' : 'h-[200px]'} flex items-center justify-center bg-neutral-900/60">
        <img
          src={currentShot.src}
          alt={currentShot.caption[locale]}
          class="w-full h-full object-cover object-top"
          loading={isModal ? 'eager' : 'lazy'}
        />

        {#if isModal}
          <button
            type="button"
            onclick={(e) => { e.stopPropagation(); lightboxOpen = true; }}
            class="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-lg bg-neutral-950/85 border border-neutral-700 px-2.5 py-1.5 text-[11px] font-mono text-neutral-200 hover:text-white hover:border-emerald-500/60 transition-colors cursor-pointer min-h-[36px]"
            aria-label="Perbesar screenshot"
          >
            <Maximize2 class="h-3.5 w-3.5 text-emerald-400" />
            <span>{locale === 'id' ? 'Perbesar' : 'Expand'}</span>
          </button>
        {/if}

        {#if shots.length > 1}
          <button
            type="button"
            onclick={prevShot}
            class="absolute left-2 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-neutral-950/85 border border-neutral-700 text-neutral-200 hover:text-white flex items-center justify-center cursor-pointer"
            aria-label="Screenshot sebelumnya"
          >
            <ChevronLeft class="h-4 w-4" />
          </button>
          <button
            type="button"
            onclick={nextShot}
            class="absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-neutral-950/85 border border-neutral-700 text-neutral-200 hover:text-white flex items-center justify-center cursor-pointer"
            aria-label="Screenshot berikutnya"
          >
            <ChevronRight class="h-4 w-4" />
          </button>
        {/if}
      </div>

      <!-- Caption & Dots Bar -->
      <div class="flex items-center justify-between gap-3 px-3.5 py-2.5 border-t border-neutral-800/80 bg-neutral-900/50">
        <p class="text-[11px] text-neutral-300 leading-snug line-clamp-2">
          {currentShot.caption[locale]}
        </p>
        {#if shots.length > 1}
          <span class="font-mono text-[10px] text-emerald-400 shrink-0">
            {activeIndex + 1}/{shots.length}
          </span>
        {/if}
      </div>
    </div>
  {:else}
    <div class="p-6 text-center text-xs font-mono text-neutral-500">
      {project.title} — Production System
    </div>
  {/if}
</div>

<!-- Fullscreen Lightbox (Modal Only) -->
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
      aria-label="Tutup latar pratinjau"
    ></button>
    <button
      type="button"
      onclick={() => (lightboxOpen = false)}
      class="absolute top-4 right-4 z-10 h-11 w-11 rounded-full bg-neutral-900 border border-neutral-700 text-neutral-200 hover:text-white flex items-center justify-center cursor-pointer"
      aria-label="Tutup lightbox"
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

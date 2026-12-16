<script lang="ts">
  import type { ProjectItem, Locale } from '../types/portfolio';
  import Badge from '../lib/components/ui/badge.svelte';
  import { Globe, Maximize2, X, Clock, CheckSquare } from 'lucide-svelte';

  interface Props {
    project: ProjectItem;
    locale: Locale;
    isModal?: boolean;
  }

  let { project, locale, isModal = false }: Props = $props();

  let lightboxOpen = $state(false);
  const currentShot = $derived((project.screenshots ?? [])[0] ?? null);
</script>

<div class="w-full rounded-xl border border-stone-200 bg-stone-100/70 overflow-hidden dark:border-neutral-800 dark:bg-neutral-950">
  {#if currentShot}
    <!-- Browser Frame Window Topbar -->
    <div class="flex items-center justify-between border-b border-stone-200 bg-white px-3.5 py-2 text-xs font-mono dark:border-neutral-800 dark:bg-neutral-900">
      <div class="flex items-center gap-1.5 min-w-0">
        <Globe class="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
        <span class="truncate text-neutral-700 dark:text-neutral-300">
          {project.liveUrl ? project.liveUrl.replace('https://', '') : project.slug}
        </span>
      </div>
      <span class="font-mono text-[11px] font-semibold uppercase text-emerald-800 dark:text-emerald-400 shrink-0">
        {project.status === 'live' ? 'LIVE' : project.category}
      </span>
    </div>

    <div class="relative bg-stone-100 dark:bg-neutral-900/60">
      <div class="relative overflow-hidden aspect-[16/10] flex items-center justify-center">
        <img
          src={currentShot.src}
          alt={currentShot.caption[locale]}
          width="1280"
          height="800"
          class="w-full h-full object-cover object-top"
          loading={isModal ? 'eager' : 'lazy'}
        />

        {#if isModal}
          <button
            type="button"
            onclick={(e) => {
              e.stopPropagation();
              lightboxOpen = true;
            }}
            class="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white/95 px-3 py-1.5 text-xs font-mono text-neutral-900 hover:border-emerald-700 dark:border-neutral-700 dark:bg-neutral-950/90 dark:text-neutral-200 min-h-[36px]"
            aria-label={locale === 'id' ? 'Perbesar tangkapan layar' : 'Expand screenshot'}
          >
            <Maximize2 class="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            <span>{locale === 'id' ? 'Perbesar' : 'Expand'}</span>
          </button>
        {/if}
      </div>

      <div class="px-3.5 py-2.5 border-t border-stone-200 bg-white dark:border-neutral-800 dark:bg-neutral-900/70">
        <p class="text-xs text-neutral-600 dark:text-neutral-300 leading-snug">
          {currentShot.caption[locale]}
        </p>
      </div>
    </div>
  {:else if project.placeholderSpec}
    <!-- Honest, Structured Placeholder Frame (Zero Fake Screenshots) -->
    <div class="p-4 sm:p-5 space-y-3 bg-stone-50 dark:bg-neutral-900/70">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <Badge variant="amber" class="gap-1.5">
          <Clock class="h-3 w-3" aria-hidden="true" />
          <span>{project.placeholderSpec.badge[locale]}</span>
        </Badge>
        <span class="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
          TODO: Media Demo
        </span>
      </div>

      <div class="space-y-1.5">
        <p class="text-sm font-semibold text-neutral-900 dark:text-white leading-snug">
          {project.placeholderSpec.headline[locale]}
        </p>
        <p class="text-xs text-neutral-600 dark:text-neutral-300 font-reading leading-relaxed">
          {project.placeholderSpec.scenario[locale]}
        </p>
      </div>

      <div class="pt-2 border-t border-stone-200 dark:border-neutral-800 space-y-1.5">
        {#each project.placeholderSpec.nextBuildItems[locale] as todo}
          <div class="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-300">
            <CheckSquare class="h-3.5 w-3.5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{todo}</span>
          </div>
        {/each}
      </div>
    </div>
  {/if}
</div>

<svelte:window
  onkeydown={(e) => {
    if (lightboxOpen && e.key === 'Escape') {
      lightboxOpen = false;
    }
  }}
/>

{#if lightboxOpen && currentShot}
  <div
    class="fixed inset-0 z-[70] bg-black/90 flex flex-col items-center justify-center p-4 sm:p-8"
    role="dialog"
    aria-modal="true"
    aria-label={locale === 'id' ? 'Pratinjau gambar penuh' : 'Fullscreen image preview'}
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
      class="absolute top-4 right-4 z-10 h-11 w-11 rounded-full bg-neutral-900 border border-neutral-700 text-neutral-200 hover:text-white flex items-center justify-center"
      aria-label="Tutup lightbox"
    >
      <X class="h-5 w-5" aria-hidden="true" />
    </button>

    <img
      src={currentShot.src}
      alt={currentShot.caption[locale]}
      width="1280"
      height="800"
      class="relative z-10 max-h-[82vh] max-w-[94vw] rounded-xl border border-neutral-800 object-contain shadow-2xl"
    />
    <p class="relative z-10 mt-3 text-xs sm:text-sm text-neutral-200 text-center max-w-2xl">
      {currentShot.caption[locale]}
    </p>
  </div>
{/if}

<script lang="ts">
  import type { ProjectItem, Locale } from '../types/portfolio';
  import Badge from '../lib/components/ui/badge.svelte';
  import { Maximize2, X, ChevronDown } from 'lucide-svelte';

  interface Props {
    project: ProjectItem;
    locale: Locale;
    isModal?: boolean;
  }

  let { project, locale, isModal = false }: Props = $props();

  let lightboxOpen = $state(false);
  const currentShot = $derived((project.screenshots ?? [])[0] ?? null);
</script>

<svelte:window
  onkeydown={(e) => {
    if (lightboxOpen && e.key === 'Escape') {
      lightboxOpen = false;
    }
  }}
/>

{#if currentShot}
  <div class="w-full rounded-sm border border-[#d6cfc2] bg-[#faf8f3] overflow-hidden dark:border-[#2e2a26] dark:bg-[#1a1816]">
    <div class="flex items-center justify-between border-b border-[#d6cfc2] px-3.5 py-2 text-xs font-mono dark:border-[#2e2a26]">
      <span class="truncate text-[#524d46] dark:text-[#a8a29e]">
        {project.liveUrl ? project.liveUrl.replace('https://', '') : project.slug}
      </span>
      <span class="font-mono text-[11px] font-medium text-[#1b4332] dark:text-[#d97757] shrink-0">
        {project.status === 'live' ? 'Live' : project.category}
      </span>
    </div>

    <div class="relative bg-[#ebe5da] dark:bg-[#121110]">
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
            class="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-sm border border-[#d6cfc2] bg-[#faf8f3]/95 px-3 py-1.5 text-xs font-mono text-[#161513] hover:border-[#1b4332] dark:border-[#2e2a26] dark:bg-[#121110]/90 dark:text-[#f4f0e8] min-h-[36px]"
            aria-label={locale === 'id' ? 'Perbesar tangkapan layar' : 'Expand screenshot'}
          >
            <Maximize2 class="h-3.5 w-3.5 text-[#1b4332] dark:text-[#d97757]" aria-hidden="true" />
            <span>{locale === 'id' ? 'Perbesar' : 'Expand'}</span>
          </button>
        {/if}
      </div>

      <div class="px-3.5 py-2.5 border-t border-[#d6cfc2] bg-[#faf8f3] dark:border-[#2e2a26] dark:bg-[#1a1816]">
        <p class="text-xs text-[#524d46] dark:text-[#a8a29e] leading-snug">
          {currentShot.caption[locale]}
        </p>
      </div>
    </div>
  </div>
{:else if project.placeholderSpec}
  <!-- Clean Architectural Spec Inset (Zero Card-in-Card Nesting, Zero Raw TODO Tag) -->
  <div class="border-l-2 border-[#9a3412] dark:border-[#d97757] pl-4 py-1 space-y-2.5">
    <div class="flex flex-wrap items-center gap-2">
      <Badge variant="amber">{project.placeholderSpec.badge[locale]}</Badge>
    </div>

    <p class="text-sm font-medium text-[#161513] dark:text-[#f4f0e8] leading-snug">
      {project.placeholderSpec.headline[locale]}
    </p>
    <p class="text-xs text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed">
      {project.placeholderSpec.scenario[locale]}
    </p>

    <details class="group pt-1">
      <summary class="inline-flex items-center gap-1.5 text-xs font-mono text-[#9a3412] dark:text-[#d97757] hover:underline underline-offset-4 list-none min-h-[36px]">
        <span>{locale === 'id' ? 'Daftar aset yang dijadwalkan' : 'Scheduled demo assets'}</span>
        <ChevronDown class="h-3.5 w-3.5 transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <ul class="mt-2 space-y-1 text-xs text-[#524d46] dark:text-[#a8a29e]">
        {#each project.placeholderSpec.nextBuildItems[locale] as item}
          <li class="flex items-start gap-2">
            <span class="font-mono text-[#9a3412] dark:text-[#d97757]" aria-hidden="true">-</span>
            <span>{item}</span>
          </li>
        {/each}
      </ul>
    </details>
  </div>
{/if}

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
      class="absolute top-4 right-4 z-10 h-11 w-11 rounded-md bg-[#1a1816] border border-[#3d3731] text-[#f4f0e8] hover:border-[#d97757] flex items-center justify-center"
      aria-label="Tutup lightbox"
    >
      <X class="h-5 w-5" aria-hidden="true" />
    </button>

    <img
      src={currentShot.src}
      alt={currentShot.caption[locale]}
      width="1280"
      height="800"
      class="relative z-10 max-h-[82vh] max-w-[94vw] rounded-sm border border-[#2e2a26] object-contain shadow-2xl"
    />
    <p class="relative z-10 mt-3 text-xs sm:text-sm text-[#e7e2d9] text-center max-w-2xl">
      {currentShot.caption[locale]}
    </p>
  </div>
{/if}

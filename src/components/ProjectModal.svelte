<script lang="ts">
  import type { ProjectItem, Locale } from '../types/portfolio';
  import { X, Github, ArrowUpRight, MessageSquare } from 'lucide-svelte';
  import AppVisualPreview from './AppVisualPreview.svelte';
  import Badge from '../lib/components/ui/badge.svelte';

  interface Props {
    project: ProjectItem | null;
    locale: Locale;
    onClose: () => void;
  }

  let { project, locale, onClose }: Props = $props();

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      onClose();
    }
  }

  $effect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeydown);
    } else {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeydown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeydown);
    };
  });
</script>

{#if project}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 transition-opacity duration-150"
    onclick={(e) => {
      if (e.target === e.currentTarget) onClose();
    }}
    role="presentation"
  >
    <div
      class="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-md border border-[#d6cfc2] bg-[#f4f0e8] p-6 sm:p-8 shadow-2xl text-[#161513] space-y-6 dark:border-[#2e2a26] dark:bg-[#121110] dark:text-[#f4f0e8]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      tabindex="-1"
    >
      <button
        type="button"
        onclick={onClose}
        class="absolute top-4 right-4 flex items-center justify-center rounded-md border border-[#d6cfc2] bg-[#faf8f3] p-2 text-[#524d46] hover:text-[#161513] dark:border-[#2e2a26] dark:bg-[#1a1816] dark:text-[#a8a29e] dark:hover:text-white min-h-[44px] min-w-[44px]"
        aria-label={locale === 'id' ? 'Tutup modal' : 'Close modal'}
      >
        <X class="h-5 w-5" aria-hidden="true" />
      </button>

      <div class="space-y-2 pr-12">
        <div class="flex flex-wrap items-center gap-2">
          <Badge variant="outline">{project.category.toUpperCase()}</Badge>
          <span class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">0{project.priority}</span>
        </div>
        <h2 id="modal-title" class="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#161513] dark:text-[#f4f0e8]">
          {project.title[locale]}
        </h2>
        <p class="text-sm sm:text-base text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed">
          {project.subtitle[locale]}
        </p>
      </div>

      <AppVisualPreview {project} {locale} isModal={true} />

      <div class="grid grid-cols-1 md:grid-cols-2 border-y border-[#d6cfc2] dark:border-[#2e2a26] md:divide-x divide-y md:divide-y-0 divide-[#d6cfc2] dark:divide-[#2e2a26]">
        <div class="py-4 md:pr-6 space-y-1.5">
          <div class="font-mono text-xs font-semibold text-[#9a3412] dark:text-[#d97757]">
            {locale === 'id' ? 'Masalah yang diselesaikan' : 'Problem statement'}
          </div>
          <p class="text-xs sm:text-sm text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed">
            {project.problemStatement[locale]}
          </p>
        </div>

        <div class="py-4 md:pl-6 space-y-1.5">
          <div class="font-mono text-xs font-semibold text-[#1b4332] dark:text-[#d97757]">
            {locale === 'id' ? 'Solusi arsitektur' : 'Architecture solution'}
          </div>
          <p class="text-xs sm:text-sm text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed">
            {project.architectureSolution[locale]}
          </p>
        </div>
      </div>

      <div class="space-y-3">
        <h3 class="font-mono text-xs font-semibold text-[#524d46] dark:text-[#a8a29e]">
          {locale === 'id' ? 'Alur eksekusi sistem' : 'System execution flow'}
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {#each project.architectureFlow as flow}
            <div class="rounded-sm border border-[#d6cfc2] bg-[#faf8f3] p-3 space-y-1 dark:border-[#2e2a26] dark:bg-[#1a1816]">
              <div class="flex items-center justify-between gap-2 text-xs font-mono">
                <span class="text-[#9a3412] dark:text-[#d97757] font-semibold">{flow.step}</span>
                <span class="text-[#161513] dark:text-[#f4f0e8] font-medium text-right">{flow.title}</span>
              </div>
              <p class="text-xs text-[#524d46] dark:text-[#a8a29e] font-reading leading-normal">
                {flow.detail}
              </p>
            </div>
          {/each}
        </div>
      </div>

      <div class="grid grid-cols-3 gap-3 border-y border-[#d6cfc2] py-3 dark:border-[#2e2a26]">
        {#each project.metrics as metric}
          <div class="space-y-0.5 min-w-0">
            <div class="font-mono text-[11px] text-[#524d46] dark:text-[#a8a29e] truncate">{metric.label}</div>
            <div class="font-mono text-sm sm:text-base font-semibold text-[#161513] dark:text-[#f4f0e8] truncate">{metric.value}</div>
          </div>
        {/each}
      </div>

      <ul class="space-y-2 text-xs sm:text-sm text-[#161513] dark:text-[#e7e2d9]">
        {#each project.highlights[locale] as highlight}
          <li class="flex items-start gap-2.5">
            <span class="font-mono text-xs text-[#9a3412] dark:text-[#d97757] mt-0.5 shrink-0" aria-hidden="true">/</span>
            <span>{highlight}</span>
          </li>
        {/each}
      </ul>

      <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#d6cfc2] dark:border-[#2e2a26]">
        <div class="flex flex-wrap items-center gap-2">
          {#if project.liveUrl}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-md bg-[#1b4332] px-4 py-2 text-xs font-semibold text-white hover:bg-[#143326] dark:bg-[#d97757] dark:text-[#121110] min-h-[44px]"
            >
              <span>{locale === 'id' ? 'Buka Live Demo' : 'Open Live Demo'}</span>
              <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          {/if}
          {#if project.repoUrl}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-md border border-[#c7bfb0] bg-[#faf8f3] px-4 py-2 text-xs font-mono font-medium text-[#161513] hover:border-[#1b4332] dark:border-[#332f2a] dark:bg-[#1a1816] dark:text-[#f4f0e8] min-h-[44px]"
            >
              <Github class="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight class="h-3 w-3" aria-hidden="true" />
            </a>
          {/if}
          <a
            href={`https://wa.me/6289625345646?text=${encodeURIComponent(`Halo Ihza, saya tertarik solusi seperti "${project.title.id}".`)}`}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 rounded-md border border-[#1b4332]/30 bg-[#1b4332]/8 px-4 py-2 text-xs font-semibold text-[#1b4332] hover:border-[#1b4332] dark:border-[#d97757]/40 dark:bg-[#d97757]/12 dark:text-[#e69a7e] min-h-[44px]"
          >
            <MessageSquare class="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === 'id' ? 'Diskusi via WA' : 'Discuss on WA'}</span>
          </a>
        </div>

        <button
          type="button"
          onclick={onClose}
          class="rounded-md border border-[#c7bfb0] bg-[#faf8f3] px-4 py-2 font-mono text-xs text-[#524d46] hover:text-[#161513] dark:border-[#2e2a26] dark:bg-[#1a1816] dark:text-[#a8a29e] dark:hover:text-white min-h-[44px]"
        >
          {locale === 'id' ? 'Tutup (Esc)' : 'Close (Esc)'}
        </button>
      </div>
    </div>
  </div>
{/if}

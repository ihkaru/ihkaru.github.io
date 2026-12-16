<script lang="ts">
  import type { ProjectItem, Locale } from '../types/portfolio';
  import { X, Github, ArrowUpRight, CheckCircle2, Cpu, ShieldAlert, Zap, MessageSquare } from 'lucide-svelte';
  import AppVisualPreview from './AppVisualPreview.svelte';
  import ProjectIcon from './ProjectIcon.svelte';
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
      class="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 shadow-2xl text-neutral-900 space-y-6 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      tabindex="-1"
    >
      <button
        type="button"
        onclick={onClose}
        class="absolute top-4 right-4 flex items-center justify-center rounded-lg border border-stone-300 bg-stone-50 p-2 text-neutral-600 hover:text-neutral-950 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400 dark:hover:text-white min-h-[44px] min-w-[44px]"
        aria-label={locale === 'id' ? 'Tutup modal' : 'Close modal'}
      >
        <X class="h-5 w-5" aria-hidden="true" />
      </button>

      <div class="space-y-2 pr-12">
        <div class="flex flex-wrap items-center gap-2">
          <Badge variant="outline">{project.category.toUpperCase()}</Badge>
          <span class="font-mono text-xs text-neutral-500 dark:text-neutral-400">#{project.priority}</span>
        </div>
        <h2 id="modal-title" class="text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 dark:text-white flex items-center gap-2.5">
          <ProjectIcon name={project.iconKey} class="h-6 w-6 text-emerald-700 dark:text-emerald-400 shrink-0" />
          <span>{project.title[locale]}</span>
        </h2>
        <p class="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 font-reading leading-relaxed">
          {project.subtitle[locale]}
        </p>
      </div>

      <AppVisualPreview {project} {locale} isModal={true} />

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="rounded-xl border border-red-700/20 bg-red-50/70 p-4 space-y-2 dark:border-red-500/20 dark:bg-red-950/15">
          <div class="flex items-center gap-2 font-mono text-xs font-semibold text-red-800 dark:text-red-400">
            <ShieldAlert class="h-4 w-4" aria-hidden="true" />
            <span>{locale === 'id' ? 'Masalah yang Diselesaikan' : 'Problem Statement'}</span>
          </div>
          <p class="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 font-reading leading-relaxed">
            {project.problemStatement[locale]}
          </p>
        </div>

        <div class="rounded-xl border border-emerald-700/20 bg-emerald-50/70 p-4 space-y-2 dark:border-emerald-500/20 dark:bg-emerald-950/15">
          <div class="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-400">
            <Zap class="h-4 w-4" aria-hidden="true" />
            <span>{locale === 'id' ? 'Solusi Arsitektur' : 'Architecture Solution'}</span>
          </div>
          <p class="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 font-reading leading-relaxed">
            {project.architectureSolution[locale]}
          </p>
        </div>
      </div>

      <div class="space-y-3">
        <h3 class="font-mono text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 flex items-center gap-2">
          <Cpu class="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
          <span>{locale === 'id' ? 'Alur Eksekusi Sistem' : 'System Execution Flow'}</span>
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {#each project.architectureFlow as flow}
            <div class="rounded-lg border border-stone-200 bg-stone-50 p-3 space-y-1 dark:border-neutral-800 dark:bg-neutral-950/70">
              <div class="flex items-center justify-between gap-2 text-xs font-mono">
                <span class="text-emerald-800 dark:text-emerald-400 font-semibold">{flow.step}</span>
                <span class="text-neutral-950 dark:text-white font-medium text-right">{flow.title}</span>
              </div>
              <p class="text-xs text-neutral-600 dark:text-neutral-400 font-reading leading-normal">
                {flow.detail}
              </p>
            </div>
          {/each}
        </div>
      </div>

      <div class="grid grid-cols-3 gap-3">
        {#each project.metrics as metric}
          <div class="rounded-xl border border-stone-200 bg-stone-50 p-3 space-y-1 dark:border-neutral-800 dark:bg-neutral-950/80 min-w-0">
            <div class="font-mono text-[11px] text-neutral-500 dark:text-neutral-400 truncate">{metric.label}</div>
            <div class="font-mono text-sm sm:text-base font-bold text-neutral-950 dark:text-white truncate">{metric.value}</div>
          </div>
        {/each}
      </div>

      <ul class="space-y-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
        {#each project.highlights[locale] as highlight}
          <li class="flex items-start gap-2.5">
            <CheckCircle2 class="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{highlight}</span>
          </li>
        {/each}
      </ul>

      <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-stone-200 dark:border-neutral-800">
        <div class="flex flex-wrap items-center gap-2">
          {#if project.liveUrl}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-500 dark:text-neutral-950 min-h-[44px]"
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
              class="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-stone-50 px-4 py-2 text-xs font-mono font-medium text-neutral-800 hover:border-stone-400 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 min-h-[44px]"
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
            class="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700/30 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-900 hover:border-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/30 dark:text-emerald-300 min-h-[44px]"
          >
            <MessageSquare class="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === 'id' ? 'Diskusi via WA' : 'Discuss on WA'}</span>
          </a>
        </div>

        <button
          type="button"
          onclick={onClose}
          class="rounded-lg border border-stone-300 bg-stone-50 px-4 py-2 font-mono text-xs text-neutral-700 hover:text-neutral-950 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400 dark:hover:text-white min-h-[44px]"
        >
          {locale === 'id' ? 'Tutup (Esc)' : 'Close (Esc)'}
        </button>
      </div>
    </div>
  </div>
{/if}

<script lang="ts">
  import type { Locale, ProjectItem } from '../types/portfolio';
  import { projects, plannedDemos } from '../data/projects';
  import AppVisualPreview from './AppVisualPreview.svelte';
  import ProjectIcon from './ProjectIcon.svelte';
  import Badge from '../lib/components/ui/badge.svelte';
  import { ArrowUpRight, MessageSquare, Terminal, Clock, ChevronDown } from 'lucide-svelte';

  interface Props {
    locale: Locale;
    onOpenModal: (project: ProjectItem) => void;
  }

  let { locale, onOpenModal }: Props = $props();

  const liveProject = projects.find((p) => p.id === 'research-bench');
  const preparingProjects = projects.filter(
    (p) => (p.audience === 'services' || p.audience === 'both') && p.status === 'preparing-demo'
  );
</script>

<section id="karya" class="py-12 sm:py-16 border-b border-stone-200 dark:border-neutral-900">
  <div class="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
    <!-- Section Heading -->
    <div class="max-w-2xl space-y-2">
      <div class="font-mono text-xs uppercase tracking-wider text-emerald-800 dark:text-emerald-400 font-semibold">
        {locale === 'id' ? 'Bukti Karya & Roadmap Demo' : 'Live Proof & Upcoming Demos'}
      </div>
      <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
        {locale === 'id'
          ? 'Yang sudah bisa dicoba hari ini & yang sedang disiapkan'
          : 'What you can test today & what is scheduled next'}
      </h2>
      <p class="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-reading leading-relaxed">
        {locale === 'id'
          ? 'Saya hanya memajang karya dengan data bersih dan fungsi yang jelas. Proyek dengan data kantor/internal telah dibersihkan dari halaman ini dan sedang dibuatkan versi demo bisnisnya.'
          : 'Only clean, verifiable work is displayed here. Internal-only systems have been removed and are being rebuilt as public business demos.'}
      </p>
    </div>

    <!-- Tier 1: Live Spotlight (Research Bench) -->
    {#if liveProject}
      <div
        class="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-neutral-800 dark:bg-neutral-900/50"
      >
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-6 space-y-4">
            <div class="flex flex-wrap items-center gap-2">
              <Badge variant="emerald">
                {locale === 'id' ? 'Live & Bisa Dicoba Sekarang' : 'Live & Interactive'}
              </Badge>
              <span class="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                {liveProject.metrics[0]?.value}
              </span>
            </div>

            <h3 class="text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white flex items-center gap-2.5">
              <ProjectIcon name={liveProject.iconKey} class="h-6 w-6 text-emerald-700 dark:text-emerald-400 shrink-0" />
              <span>{liveProject.title[locale]}</span>
            </h3>

            <p class="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 font-reading leading-relaxed">
              {liveProject.businessImpact[locale]}
            </p>

            <div class="flex flex-wrap gap-1.5">
              {#each liveProject.techStack as tech}
                <span class="rounded bg-stone-100 px-2.5 py-1 font-mono text-xs text-neutral-700 border border-stone-200 dark:bg-neutral-950 dark:text-neutral-300 dark:border-neutral-800">
                  {tech}
                </span>
              {/each}
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              {#if liveProject.liveUrl}
                <a
                  href={liveProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-500 dark:text-neutral-950 dark:hover:bg-emerald-400 transition-colors min-h-[44px]"
                >
                  <span>{locale === 'id' ? 'Buka Live Demo' : 'Open Live Demo'}</span>
                  <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
                </a>
              {/if}

              <button
                type="button"
                onclick={() => onOpenModal(liveProject)}
                class="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 font-mono text-xs font-medium text-neutral-800 hover:border-emerald-700 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200 transition-colors min-h-[44px]"
              >
                <Terminal class="h-4 w-4" aria-hidden="true" />
                <span>{locale === 'id' ? 'Lihat Ringkasan Teknis' : 'Technical Spec'}</span>
              </button>
            </div>
          </div>

          <div class="lg:col-span-6">
            <AppVisualPreview project={liveProject} {locale} isModal={false} />
          </div>
        </div>
      </div>
    {/if}

    <!-- Tier 2: Production Systems Pending Clean Business Demo (Aina & Cerdas) -->
    <div class="space-y-4">
      <h3 class="font-mono text-xs font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
        {locale === 'id'
          ? 'Sistem Produksi (Versi Demo Bisnis Sedang Disiapkan)'
          : 'Production Systems (Clean Business Demos Scheduled)'}
      </h3>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        {#each preparingProjects as project (project.id)}
          <div
            class="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 space-y-5 dark:border-neutral-800 dark:bg-neutral-900/50"
          >
            <div class="space-y-4">
              <AppVisualPreview {project} {locale} isModal={false} />

              <div class="space-y-2">
                <h4 class="text-lg font-bold text-neutral-950 dark:text-white flex items-center gap-2">
                  <ProjectIcon name={project.iconKey} class="h-5 w-5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                  <span>{project.title[locale]}</span>
                </h4>
                <p class="text-sm text-neutral-600 dark:text-neutral-300 font-reading leading-relaxed">
                  {project.businessImpact[locale]}
                </p>
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-stone-200 dark:border-neutral-800">
              <button
                type="button"
                onclick={() => onOpenModal(project)}
                class="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-800 hover:text-emerald-950 dark:text-emerald-400 dark:hover:text-emerald-300 min-h-[44px]"
              >
                <Terminal class="h-3.5 w-3.5" aria-hidden="true" />
                <span>{locale === 'id' ? 'Lihat Alur Kerja' : 'Inspect Workflow'}</span>
              </button>

              <a
                href={`https://wa.me/6289625345646?text=${encodeURIComponent(`Halo Ihza, saya ingin tanya soal sistem "${project.title.id}".`)}`}
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 text-xs font-semibold text-neutral-800 hover:border-emerald-700 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200 min-h-[44px]"
              >
                <MessageSquare class="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                <span>{locale === 'id' ? 'Tanya via WA' : 'Ask via WA'}</span>
              </a>
            </div>
          </div>
        {/each}
      </div>
    </div>

    <!-- Tier 3: Planned Demos & Free Lead-Magnet Tools (Honest Placeholders) -->
    <div id="roadmap-demo" class="space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h3 class="font-mono text-xs font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
            {locale === 'id'
              ? 'Placeholder Karya & Tool Gratis Berikutnya'
              : 'Upcoming Public Demos & Free Browser Tools'}
          </h3>
          <p class="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
            {locale === 'id'
              ? 'Daftar demo interaktif dan utilitas gratis yang sedang dibangun untuk langsung dipakai pengunjung Threads.'
              : 'Interactive demos and free utilities currently queued for public release.'}
          </p>
        </div>
      </div>

      <div class="divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-900/50">
        {#each plannedDemos as item (item.id)}
          <div class="p-5 sm:p-6 space-y-3">
            <div class="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div class="space-y-2 max-w-2xl">
                <div class="flex flex-wrap items-center gap-2">
                  <Badge variant="amber" class="gap-1.5">
                    <Clock class="h-3 w-3" aria-hidden="true" />
                    <span>{item.statusLabel[locale]}</span>
                  </Badge>
                  <span class="font-mono text-xs text-neutral-500 dark:text-neutral-400 break-words [overflow-wrap:anywhere]">
                    {item.targetPath}
                  </span>
                </div>

                <h4 class="text-base sm:text-lg font-bold text-neutral-950 dark:text-white flex items-center gap-2">
                  <ProjectIcon name={item.iconKey} class="h-5 w-5 text-amber-700 dark:text-amber-400 shrink-0" />
                  <span>{item.title[locale]}</span>
                </h4>

                <p class="text-sm text-neutral-600 dark:text-neutral-300 font-reading leading-relaxed">
                  {item.benefit[locale]}
                </p>
              </div>

              <div class="shrink-0">
                <a
                  href={`https://wa.me/6289625345646?text=${encodeURIComponent(`Halo Ihza, saya tertarik jadi contoh bisnis / pilot untuk "${item.title.id}".`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-stone-50 px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:border-emerald-700 hover:text-emerald-800 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200 min-h-[44px]"
                >
                  <MessageSquare class="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  <span>{locale === 'id' ? 'Ajukan Jadi Contoh Bisnis' : 'Request Early Pilot'}</span>
                </a>
              </div>
            </div>

            <details class="group rounded-lg border border-stone-200 bg-stone-50/80 px-3.5 py-2 dark:border-neutral-800 dark:bg-neutral-950/60">
              <summary class="flex items-center justify-between text-xs font-mono font-medium text-neutral-700 dark:text-neutral-300 min-h-[36px] list-none">
                <span>{locale === 'id' ? 'Checklist yang sedang disiapkan (TODO Build)' : 'Build Checklist (TODO)'}</span>
                <ChevronDown class="h-4 w-4 text-neutral-500 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <ul class="mt-2 pt-2 border-t border-stone-200 dark:border-neutral-800 space-y-1.5 text-xs text-neutral-600 dark:text-neutral-400">
                {#each item.todoItems[locale] as step}
                  <li class="flex items-start gap-2">
                    <span class="font-mono text-amber-700 dark:text-amber-400">[ ]</span>
                    <span>{step}</span>
                  </li>
                {/each}
              </ul>
            </details>
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>

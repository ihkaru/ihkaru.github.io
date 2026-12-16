<script lang="ts">
  import type { Locale, ProjectItem } from '../types/portfolio';
  import { projects } from '../data/projects';
  import AppVisualPreview from './AppVisualPreview.svelte';
  import ProjectIcon from './ProjectIcon.svelte';
  import Badge from '../lib/components/ui/badge.svelte';
  import { ArrowLeft, Terminal, Github, ArrowUpRight, Briefcase, GraduationCap } from 'lucide-svelte';

  interface Props {
    locale: Locale;
    onBackToServices: () => void;
    onOpenModal: (project: ProjectItem) => void;
  }

  let { locale, onBackToServices, onOpenModal }: Props = $props();

  let activeFilter = $state<string>('all');

  const filters = [
    { id: 'all', label: { id: 'Semua (5)', en: 'All (5)' } },
    { id: 'systems', label: { id: 'Systems & Rust', en: 'Systems & Rust' } },
    { id: 'automation', label: { id: 'Automation', en: 'Automation' } },
    { id: 'field-app', label: { id: 'Field App', en: 'Field App' } },
    { id: 'web-tool', label: { id: 'Web & Data', en: 'Web & Data' } }
  ];

  const filtered = $derived(
    activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter)
  );
</script>

<section class="py-10 sm:py-14 border-b border-stone-200 dark:border-neutral-900">
  <div class="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
    <!-- Top Return Bar & Technical Header -->
    <div class="space-y-6">
      <button
        type="button"
        onclick={onBackToServices}
        class="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-mono font-semibold text-neutral-800 hover:border-emerald-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 min-h-[44px]"
      >
        <ArrowLeft class="h-4 w-4" aria-hidden="true" />
        <span>{locale === 'id' ? 'Kembali ke Halaman Layanan' : 'Back to Services View'}</span>
      </button>

      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div class="space-y-2 max-w-2xl">
          <div class="font-mono text-xs uppercase tracking-wider text-emerald-800 dark:text-emerald-400 font-semibold">
            Systems Engineering Mode
          </div>
          <h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white">
            {locale === 'id'
              ? 'Arsitektur Sistem, Rust & Otomasi Skala Produksi'
              : 'Systems Architecture, Rust & Production Automation'}
          </h1>
          <p class="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-reading leading-relaxed">
            {locale === 'id'
              ? 'Tampilan teknis khusus rekruter, CTO, dan sesama engineer. Menampilkan sistem yang benar-benar dibangun dan diverifikasi, tanpa item duplikat atau tautan terblokir.'
              : 'Technical view tailored for recruiters, CTOs, and fellow engineers. Focused on original architecture, memory efficiency, and verifiable deliverables.'}
          </p>
        </div>

        <!-- Category Filters -->
        <div class="flex flex-wrap gap-1.5" role="group" aria-label="Filter kategori proyek">
          {#each filters as f}
            <button
              type="button"
              onclick={() => (activeFilter = f.id)}
              class={`rounded-lg border px-3 py-2 font-mono text-xs font-medium transition-colors min-h-[44px] ${
                activeFilter === f.id
                  ? 'border-emerald-700 bg-emerald-700 text-white dark:border-emerald-500 dark:bg-emerald-500 dark:text-neutral-950'
                  : 'border-stone-300 bg-white text-neutral-700 hover:border-stone-400 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300'
              }`}
            >
              {f.label[locale]}
            </button>
          {/each}
        </div>
      </div>
    </div>

    <!-- Filtered Project Grid (with honest empty state) -->
    {#if filtered.length === 0}
      <div class="rounded-2xl border border-stone-200 bg-white p-8 text-center space-y-3 dark:border-neutral-800 dark:bg-neutral-900/50">
        <p class="text-sm text-neutral-600 dark:text-neutral-400">
          {locale === 'id' ? 'Belum ada proyek pada kategori ini.' : 'No projects in this category yet.'}
        </p>
        <button
          type="button"
          onclick={() => (activeFilter = 'all')}
          class="inline-flex items-center rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white min-h-[44px]"
        >
          {locale === 'id' ? 'Tampilkan Semua Proyek' : 'Show All Projects'}
        </button>
      </div>
    {:else}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        {#each filtered as project (project.id)}
          <article
            class="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 space-y-5 dark:border-neutral-800 dark:bg-neutral-900/50"
          >
            <div class="space-y-4">
              <AppVisualPreview {project} {locale} isModal={false} />

              <div class="flex items-center justify-between gap-2">
                <Badge variant="outline">{project.category.toUpperCase()}</Badge>
                <span class="font-mono text-xs text-neutral-500 dark:text-neutral-400">#{project.priority}</span>
              </div>

              <div class="space-y-1.5">
                <h2 class="text-xl font-bold text-neutral-950 dark:text-white flex items-center gap-2">
                  <ProjectIcon name={project.iconKey} class="h-5 w-5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                  <span>{project.title[locale]}</span>
                </h2>
                <p class="text-sm text-neutral-600 dark:text-neutral-300 font-reading leading-relaxed">
                  {project.subtitle[locale]}
                </p>
              </div>

              <!-- Real Metrics Row -->
              <div class="grid grid-cols-3 gap-2 border-y border-stone-200 py-3 dark:border-neutral-800">
                {#each project.metrics as metric}
                  <div class="space-y-0.5 min-w-0">
                    <div class="font-mono text-[10px] text-neutral-500 dark:text-neutral-400 truncate">{metric.label}</div>
                    <div class="font-mono text-xs sm:text-sm font-bold text-neutral-900 dark:text-white truncate">{metric.value}</div>
                  </div>
                {/each}
              </div>

              <div class="flex flex-wrap gap-1.5">
                {#each project.techStack as tech}
                  <span class="rounded bg-stone-100 px-2 py-0.5 font-mono text-[11px] text-neutral-700 border border-stone-200 dark:bg-neutral-950 dark:text-neutral-300 dark:border-neutral-800">
                    {tech}
                  </span>
                {/each}
              </div>
            </div>

            <div class="flex items-center justify-between gap-2 pt-3 border-t border-stone-200 dark:border-neutral-800">
              <button
                type="button"
                onclick={() => onOpenModal(project)}
                class="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-800 hover:text-emerald-950 dark:text-emerald-400 dark:hover:text-emerald-300 min-h-[44px]"
              >
                <Terminal class="h-3.5 w-3.5" aria-hidden="true" />
                <span>{locale === 'id' ? 'Detail Arsitektur' : 'Architecture Spec'}</span>
              </button>

              <div class="flex items-center gap-2">
                {#if project.liveUrl}
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center justify-center rounded-lg border border-stone-300 bg-stone-50 p-2 text-neutral-700 hover:text-neutral-950 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-300 min-h-[44px] min-w-[44px]"
                    aria-label="Live Demo"
                    title="Live Demo"
                  >
                    <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
                  </a>
                {/if}
                {#if project.repoUrl}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center justify-center rounded-lg border border-stone-300 bg-stone-50 p-2 text-neutral-700 hover:text-neutral-950 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-300 min-h-[44px] min-w-[44px]"
                    aria-label="GitHub Repository"
                    title="GitHub Repository"
                  >
                    <Github class="h-4 w-4" aria-hidden="true" />
                  </a>
                {/if}
              </div>
            </div>
          </article>
        {/each}
      </div>
    {/if}

    <!-- Clean Career & Academic Background -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
      <div class="rounded-2xl border border-stone-200 bg-white p-6 space-y-3 dark:border-neutral-800 dark:bg-neutral-900/50">
        <div class="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
          <Briefcase class="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
          <span>{locale === 'id' ? 'Ringkasan Pengalaman' : 'Experience Summary'}</span>
        </div>
        <div class="space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
          <div>
            <div class="font-bold text-neutral-950 dark:text-white">Information System Technician (2023 - Sekarang)</div>
            <div class="text-xs text-neutral-500 dark:text-neutral-400">Unit Sistem Informasi & Pengolahan Data Regional</div>
          </div>
          <div>
            <div class="font-bold text-neutral-950 dark:text-white">Back End Developer (2022)</div>
            <div class="text-xs text-neutral-500 dark:text-neutral-400">Arksana Studio, Pontianak</div>
          </div>
        </div>
      </div>

      <div class="rounded-2xl border border-stone-200 bg-white p-6 space-y-3 dark:border-neutral-800 dark:bg-neutral-900/50">
        <div class="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
          <GraduationCap class="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
          <span>{locale === 'id' ? 'Pendidikan Formal' : 'Education'}</span>
        </div>
        <div class="space-y-1.5 text-sm text-neutral-700 dark:text-neutral-300">
          <div class="font-bold text-neutral-950 dark:text-white">
            {locale === 'id'
              ? 'Sarjana Terapan Statistika Komputasi (D-IV, 2018-2022)'
              : 'B.App.Sc. in Computational Statistics (2018-2022)'}
          </div>
          <p class="text-xs text-neutral-600 dark:text-neutral-400 font-reading leading-relaxed">
            {locale === 'id'
              ? 'Fokus pada komputasi statistik, basis data relasional, Sistem Informasi Geografis (GIS/Leaflet), dan rekayasa perangkat lunak.'
              : 'Focused on statistical computing, relational databases, Geographic Information Systems (GIS/Leaflet), and software engineering.'}
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

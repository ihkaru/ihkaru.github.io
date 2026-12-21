<script lang="ts">
  import type { Locale, ProjectItem } from '../types/portfolio';
  import { projects } from '../data/projects';
  import AppVisualPreview from './AppVisualPreview.svelte';
  import Badge from '../lib/components/ui/badge.svelte';
  import { ArrowLeft, Github, ArrowUpRight } from 'lucide-svelte';

  interface Props {
    locale: Locale;
    onBackToServices: () => void;
    onOpenModal: (project: ProjectItem) => void;
  }

  let { locale, onBackToServices, onOpenModal }: Props = $props();

  let activeFilter = $state<string>('all');

  const filters = [
    { id: 'all', label: { id: `Semua (${projects.length})`, en: `All (${projects.length})` } },
    { id: 'systems', label: { id: 'Systems & Rust', en: 'Systems & Rust' } },
    { id: 'automation', label: { id: 'Automation', en: 'Automation' } },
    { id: 'field-app', label: { id: 'Field App', en: 'Field App' } },
    { id: 'web-tool', label: { id: 'Web & Data', en: 'Web & Data' } }
  ];

  const filtered = $derived(
    activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter)
  );
</script>

<section data-rv-section data-rv-hero class="py-10 sm:py-14 border-b border-[#d6cfc2] dark:border-[#2e2a26]">
  <div class="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
    <!-- Top Return Bar & Technical Header -->
    <div class="space-y-6">
      <button
        type="button"
        onclick={onBackToServices}
        class="inline-flex items-center gap-2 rounded-md border border-[#c7bfb0] bg-[#faf8f3] px-3.5 py-2 text-xs font-mono font-medium text-[#161513] hover:border-[#1b4332] dark:border-[#332f2a] dark:bg-[#1a1816] dark:text-[#f4f0e8] min-h-[44px]"
      >
        <ArrowLeft class="h-4 w-4" aria-hidden="true" />
        <span>{locale === 'id' ? 'Kembali ke Halaman Layanan' : 'Back to Services View'}</span>
      </button>

      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div class="space-y-2 max-w-2xl">
          <div class="font-mono text-xs text-[#9a3412] dark:text-[#d97757] font-medium">
            Systems Engineering Mode
          </div>
          <h1 data-rv-resize class="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#161513] dark:text-[#f4f0e8]">
            {locale === 'id'
              ? 'Arsitektur Sistem, Rust & Otomasi Skala Produksi'
              : 'Systems Architecture, Rust & Production Automation'}
          </h1>
          <p class="text-sm sm:text-base text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed">
            {locale === 'id'
              ? 'Tampilan teknis khusus rekruter, CTO, dan sesama engineer. Menampilkan arsitektur orisinil, efisiensi memori, dan bukti uji tanpa duplikasi atau tautan terblokir.'
              : 'Technical view tailored for recruiters, CTOs, and fellow engineers. Focused on original architecture, memory efficiency, and verifiable deliverables.'}
          </p>
        </div>

        <!-- Category Filters -->
        <div class="flex flex-wrap gap-1.5" role="group" aria-label="Filter kategori proyek">
          {#each filters as f}
            <button
              type="button"
              onclick={() => (activeFilter = f.id)}
              class={`rounded-md border px-3 py-2 font-mono text-xs font-medium transition-colors min-h-[44px] ${
                activeFilter === f.id
                  ? 'border-[#1b4332] bg-[#1b4332] text-white dark:border-[#d97757] dark:bg-[#d97757] dark:text-[#121110]'
                  : 'border-[#c7bfb0] bg-[#faf8f3] text-[#524d46] hover:text-[#161513] dark:border-[#332f2a] dark:bg-[#1a1816] dark:text-[#a8a29e]'
              }`}
            >
              {f.label[locale]}
            </button>
          {/each}
        </div>
      </div>
    </div>

    <!-- Filtered Project Grid (Honest Empty State) -->
    {#if filtered.length === 0}
      <div class="rounded-md border border-[#d6cfc2] bg-[#faf8f3] p-8 text-center space-y-3 dark:border-[#2e2a26] dark:bg-[#1a1816]">
        <p class="text-sm text-[#524d46] dark:text-[#a8a29e]">
          {locale === 'id' ? 'Belum ada proyek pada kategori ini.' : 'No projects in this category yet.'}
        </p>
        <button
          type="button"
          onclick={() => (activeFilter = 'all')}
          class="inline-flex items-center rounded-md bg-[#1b4332] px-4 py-2 text-xs font-semibold text-white dark:bg-[#d97757] dark:text-[#121110] min-h-[44px]"
        >
          {locale === 'id' ? 'Tampilkan Semua Proyek' : 'Show All Projects'}
        </button>
      </div>
    {:else}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        {#each filtered as project (project.id)}
          <article
            data-rv-frame
            class="flex flex-col justify-between rounded-md border border-[#d6cfc2] bg-[#faf8f3] p-6 space-y-5 dark:border-[#2e2a26] dark:bg-[#1a1816]"
          >
            <div class="space-y-4">
              <div data-rv-frame><AppVisualPreview {project} {locale} isModal={false} /></div>

              <div class="flex items-center justify-between gap-2">
                <div data-rv-frame><Badge variant="outline">{project.category.toUpperCase()}</Badge></div>
                <span class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">0{project.priority}</span>
              </div>

              <div class="space-y-1.5">
                <h2 class="font-display text-2xl font-medium text-[#161513] dark:text-[#f4f0e8]">
                  {project.title[locale]}
                </h2>
                <p class="text-sm text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed">
                  {project.subtitle[locale]}
                </p>
              </div>

              <div data-rv-frame class="grid grid-cols-3 gap-2 border-y border-[#d6cfc2] py-3 dark:border-[#2e2a26]">
                {#each project.metrics as metric}
                  <div class="space-y-0.5 min-w-0">
                    <div class="font-mono text-[10px] text-[#524d46] dark:text-[#a8a29e] truncate">{metric.label}</div>
                    <div class="font-mono text-xs sm:text-sm font-semibold text-[#161513] dark:text-[#f4f0e8] truncate">{metric.value}</div>
                  </div>
                {/each}
              </div>

              <div class="flex flex-wrap gap-1.5">
                {#each project.techStack as tech}
                  <span class="rounded-sm bg-[#ebe5da]/80 px-2 py-0.5 font-mono text-[11px] text-[#524d46] border border-[#d6cfc2] dark:bg-[#121110] dark:text-[#a8a29e] dark:border-[#2e2a26]">
                    {tech}
                  </span>
                {/each}
              </div>
            </div>

            <div class="flex items-center justify-between gap-2 pt-3 border-t border-[#d6cfc2] dark:border-[#2e2a26]">
              <button
                type="button"
                onclick={() => onOpenModal(project)}
                class="font-mono text-xs font-semibold text-[#1b4332] hover:underline underline-offset-4 dark:text-[#d97757] min-h-[44px]"
              >
                {locale === 'id' ? 'Detail Arsitektur' : 'Architecture Spec'}
              </button>

              <div class="flex items-center gap-2">
                {#if project.liveUrl}
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center justify-center rounded-md border border-[#c7bfb0] bg-[#f4f0e8] p-2 text-[#161513] hover:border-[#1b4332] dark:border-[#332f2a] dark:bg-[#121110] dark:text-[#f4f0e8] min-h-[44px] min-w-[44px]"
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
                    class="inline-flex items-center justify-center rounded-md border border-[#c7bfb0] bg-[#f4f0e8] p-2 text-[#161513] hover:border-[#1b4332] dark:border-[#332f2a] dark:bg-[#121110] dark:text-[#f4f0e8] min-h-[44px] min-w-[44px]"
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
    <div class="grid grid-cols-1 md:grid-cols-2 border-y border-[#d6cfc2] dark:border-[#2e2a26] md:divide-x divide-y md:divide-y-0 divide-[#d6cfc2] dark:divide-[#2e2a26]">
      <div class="py-6 md:pr-8 space-y-3">
        <div class="font-mono text-xs font-medium text-[#9a3412] dark:text-[#d97757]">
          {locale === 'id' ? 'Pengalaman' : 'Experience'}
        </div>
        <div class="space-y-2.5 text-sm text-[#524d46] dark:text-[#a8a29e]">
          <div>
            <div class="font-semibold text-[#161513] dark:text-[#f4f0e8]">Information System Technician (2023 - Sekarang)</div>
            <div class="text-xs">Unit Sistem Informasi & Pengolahan Data Regional</div>
          </div>
          <div>
            <div class="font-semibold text-[#161513] dark:text-[#f4f0e8]">Back End Developer (2022)</div>
            <div class="text-xs">Arksana Studio, Pontianak</div>
          </div>
        </div>
      </div>

      <div class="py-6 md:pl-8 space-y-3">
        <div class="font-mono text-xs font-medium text-[#9a3412] dark:text-[#d97757]">
          {locale === 'id' ? 'Pendidikan formal' : 'Education'}
        </div>
        <div class="space-y-1.5 text-sm text-[#524d46] dark:text-[#a8a29e]">
          <div class="font-semibold text-[#161513] dark:text-[#f4f0e8]">
            {locale === 'id'
              ? 'Sarjana Terapan Statistika Komputasi (D-IV, 2018-2022)'
              : 'B.App.Sc. in Computational Statistics (2018-2022)'}
          </div>
          <p class="text-xs font-reading leading-relaxed">
            {locale === 'id'
              ? 'Fokus pada komputasi statistik, basis data relasional, Sistem Informasi Geografis (GIS/Leaflet), dan rekayasa perangkat lunak.'
              : 'Focused on statistical computing, relational databases, Geographic Information Systems (GIS/Leaflet), and software engineering.'}
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

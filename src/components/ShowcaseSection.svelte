<script lang="ts">
  import type { Locale, ProjectItem } from '../types/portfolio';
  import { projects, plannedDemos } from '../data/projects';
  import AppVisualPreview from './AppVisualPreview.svelte';
  import Badge from '../lib/components/ui/badge.svelte';
  import { ArrowUpRight, MessageSquare, ChevronDown } from 'lucide-svelte';

  interface Props {
    locale: Locale;
    onOpenModal: (project: ProjectItem) => void;
  }

  let { locale, onOpenModal }: Props = $props();

  const liveProjects = projects.filter((p) => p.status === 'live');
  const preparingProjects = projects.filter(
    (p) => (p.audience === 'services' || p.audience === 'both') && p.status === 'preparing-demo'
  );
</script>

<section id="karya" data-rv-section class="py-12 sm:py-16 border-b border-[#d6cfc2] dark:border-[#2e2a26]">
  <div class="mx-auto max-w-6xl px-4 sm:px-6 space-y-14">
    <!-- Section Heading -->
    <div class="max-w-2xl space-y-2.5">
      <div class="font-mono text-xs text-[#9a3412] dark:text-[#d97757] font-medium">
        02 / {locale === 'id' ? 'Bukti karya & roadmap demo' : 'Live proof & upcoming demos'}
      </div>
      <h2 class="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#161513] dark:text-[#f4f0e8]">
        {locale === 'id'
          ? 'Yang sudah bisa dicoba hari ini & yang sedang disiapkan'
          : 'What you can test today & what is scheduled next'}
      </h2>
      <p class="text-sm sm:text-base text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed">
        {locale === 'id'
          ? 'Hanya karya dengan data bersih dan fungsi yang jelas yang dipajang di sini. Sistem internal yang mengandung data sensitif telah dipisahkan dan sedang dibuatkan versi demo bisnisnya.'
          : 'Only clean, verifiable work is displayed here. Internal-only systems have been separated and are being rebuilt as public business demos.'}
      </p>
    </div>

    <!-- Tier 1: Live Spotlights (Rekap Cepat & Research Bench) -->
    {#each liveProjects as liveProject (liveProject.id)}
      <div data-rv-frame class="rounded-md border border-[#d6cfc2] bg-[#faf8f3] p-6 sm:p-8 dark:border-[#2e2a26] dark:bg-[#1a1816]">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-6 space-y-4">
            <div class="flex flex-wrap items-center gap-3">
              <div data-rv-frame>
                <Badge variant="emerald">
                  {locale === 'id' ? 'Live & Bisa Dicoba' : 'Live & Interactive'}
                </Badge>
              </div>
              <span class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">
                {liveProject.metrics[0]?.value}
              </span>
            </div>

            <h3 class="font-display text-2xl sm:text-3xl font-medium text-[#161513] dark:text-[#f4f0e8] leading-snug">
              {liveProject.title[locale]}
            </h3>

            <p class="text-sm sm:text-base text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed">
              {liveProject.businessImpact[locale]}
            </p>

            <div class="flex flex-wrap gap-1.5">
              {#each liveProject.techStack as tech}
                <span class="rounded-sm bg-[#ebe5da]/80 px-2 py-0.5 font-mono text-[11px] text-[#524d46] border border-[#d6cfc2] dark:bg-[#121110] dark:text-[#a8a29e] dark:border-[#2e2a26]">
                  {tech}
                </span>
              {/each}
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              {#if liveProject.liveUrl}
                <a
                  data-rv-frame
                  href={liveProject.liveUrl}
                  target={liveProject.liveUrl.startsWith('https://ihkaru.github.io/tools/') ? undefined : '_blank'}
                  rel={liveProject.liveUrl.startsWith('https://ihkaru.github.io/tools/') ? undefined : 'noopener noreferrer'}
                  class="inline-flex items-center gap-2 rounded-md bg-[#1b4332] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#143326] dark:bg-[#d97757] dark:text-[#121110] dark:hover:bg-[#e68767] transition-colors min-h-[44px]"
                >
                  <span>{locale === 'id' ? 'Buka Live Demo' : 'Open Live Demo'}</span>
                  <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
                </a>
              {/if}

              <button
                data-rv-frame
                type="button"
                onclick={() => onOpenModal(liveProject)}
                class="inline-flex items-center rounded-md border border-[#c7bfb0] bg-[#f4f0e8] px-4 py-2.5 font-mono text-xs font-medium text-[#161513] hover:border-[#1b4332] dark:border-[#332f2a] dark:bg-[#121110] dark:text-[#f4f0e8] transition-colors min-h-[44px]"
              >
                {locale === 'id' ? 'Lihat Ringkasan Teknis' : 'Technical Spec'}
              </button>
            </div>
          </div>

          <div data-rv-frame class="lg:col-span-6">
            <AppVisualPreview project={liveProject} {locale} isModal={false} />
          </div>
        </div>
      </div>
    {/each}

    <!-- Tier 2: Production Systems Pending Clean Business Demo (Hairline 2-Column Dossier) -->
    <div data-rv-section class="space-y-4">
      <div class="font-mono text-xs font-medium text-[#524d46] dark:text-[#a8a29e]">
        {locale === 'id'
          ? 'Sistem produksi (demo bisnis sedang disiapkan)'
          : 'Production systems (clean business demos scheduled)'}
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 border-y border-[#d6cfc2] dark:border-[#2e2a26] md:divide-x divide-y md:divide-y-0 divide-[#d6cfc2] dark:divide-[#2e2a26]">
        {#each preparingProjects as project, idx (project.id)}
          <div data-rv-frame class={`flex flex-col justify-between py-7 space-y-5 ${idx === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
            <div class="space-y-4">
              <div class="space-y-1.5">
                <h3 class="font-display text-2xl font-medium text-[#161513] dark:text-[#f4f0e8]">
                  {project.title[locale]}
                </h3>
                <p class="text-sm text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed">
                  {project.businessImpact[locale]}
                </p>
              </div>

              <div data-rv-frame><AppVisualPreview {project} {locale} isModal={false} /></div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#e2dcd0] dark:border-[#26231f]">
              <button
                type="button"
                onclick={() => onOpenModal(project)}
                class="font-mono text-xs font-semibold text-[#1b4332] hover:underline underline-offset-4 dark:text-[#d97757] min-h-[44px]"
              >
                {locale === 'id' ? 'Lihat Alur Kerja' : 'Inspect Workflow'}
              </button>

              <a
                data-rv-frame
                href={`https://wa.me/6289625345646?text=${encodeURIComponent(`Halo Ihza, saya ingin tanya soal sistem "${project.title.id}".`)}`}
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 rounded-md border border-[#c7bfb0] bg-[#faf8f3] px-3 py-2 text-xs font-semibold text-[#161513] hover:border-[#1b4332] dark:border-[#332f2a] dark:bg-[#1a1816] dark:text-[#f4f0e8] min-h-[44px]"
              >
                <MessageSquare class="h-3.5 w-3.5 text-[#1b4332] dark:text-[#d97757]" aria-hidden="true" />
                <span>{locale === 'id' ? 'Tanya via WA' : 'Ask via WA'}</span>
              </a>
            </div>
          </div>
        {/each}
      </div>
    </div>

    <!-- Tier 3: Planned Demos & Free Lead-Magnet Tools (Border-Divided Editorial Ledger) -->
    <div id="roadmap-demo" class="space-y-4">
      <div class="space-y-1">
        <div class="font-mono text-xs font-medium text-[#524d46] dark:text-[#a8a29e]">
          {locale === 'id'
            ? 'Placeholder karya & tool gratis berikutnya'
            : 'Upcoming public demos & free browser tools'}
        </div>
        <p class="text-sm text-[#524d46] dark:text-[#a8a29e]">
          {locale === 'id'
            ? 'Daftar demo interaktif dan utilitas gratis yang sedang dibangun untuk langsung dipakai pengunjung Threads.'
            : 'Interactive demos and free utilities currently queued for public release.'}
        </p>
      </div>

      <div class="divide-y divide-[#d6cfc2] border-y border-[#d6cfc2] dark:divide-[#2e2a26] dark:border-[#2e2a26]">
        {#each plannedDemos as item, idx (item.id)}
          <div data-rv-frame class="py-5 sm:py-6 space-y-3">
            <div class="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div class="space-y-2 max-w-2xl">
                <div class="flex flex-wrap items-center gap-2.5">
                  <span class="font-mono text-xs text-[#9a3412] dark:text-[#d97757]">0{idx + 1}</span>
                  <div data-rv-frame><Badge variant="amber">{item.statusLabel[locale]}</Badge></div>
                  <span class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e] break-words [overflow-wrap:anywhere]">
                    {item.targetPath}
                  </span>
                </div>

                <h4 class="font-display text-xl font-medium text-[#161513] dark:text-[#f4f0e8]">
                  {item.title[locale]}
                </h4>

                <p class="text-sm text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed">
                  {item.benefit[locale]}
                </p>
              </div>

              <div class="shrink-0">
                <a
                  data-rv-frame
                  href={`https://wa.me/6289625345646?text=${encodeURIComponent(`Halo Ihza, saya tertarik jadi contoh bisnis / pilot untuk "${item.title.id}".`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 rounded-md border border-[#c7bfb0] bg-[#faf8f3] px-3.5 py-2 text-xs font-semibold text-[#161513] hover:border-[#1b4332] dark:border-[#332f2a] dark:bg-[#1a1816] dark:text-[#f4f0e8] min-h-[44px]"
                >
                  <MessageSquare class="h-3.5 w-3.5 text-[#1b4332] dark:text-[#d97757]" aria-hidden="true" />
                  <span>{locale === 'id' ? 'Ajukan Jadi Contoh Bisnis' : 'Request Early Pilot'}</span>
                </a>
              </div>
            </div>

            <details class="group pt-1">
              <summary class="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#524d46] hover:text-[#161513] dark:text-[#a8a29e] dark:hover:text-[#f4f0e8] min-h-[36px] list-none">
                <span>{locale === 'id' ? 'Catatan rencana pengerjaan' : 'Build plan notes'}</span>
                <ChevronDown class="h-3.5 w-3.5 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <ul class="mt-2 pl-4 border-l border-[#d6cfc2] dark:border-[#2e2a26] space-y-1.5 text-xs text-[#524d46] dark:text-[#a8a29e]">
                {#each item.todoItems[locale] as step}
                  <li class="flex items-start gap-2">
                    <span class="font-mono text-[#9a3412] dark:text-[#d97757]" aria-hidden="true">-</span>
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

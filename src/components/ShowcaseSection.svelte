<script lang="ts">
  import type { Locale, ProjectItem } from '../types/portfolio';
  import { projects } from '../data/projects';
  import AppVisualPreview from './AppVisualPreview.svelte';
  import Badge from '../lib/components/ui/badge.svelte';
  import { ArrowUpRight } from 'lucide-svelte';

  interface Props {
    locale: Locale;
    onOpenModal: (project: ProjectItem) => void;
  }

  let { locale, onOpenModal }: Props = $props();

  const liveProjects = projects.filter((p) => p.status === 'live');
</script>

<section id="karya" data-rv-section class="py-12 sm:py-16 border-b border-[#d6cfc2] dark:border-[#2e2a26]">
  <div class="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
    <!-- Section Heading -->
    <div class="max-w-2xl space-y-2.5">
      <div class="font-mono text-xs text-[#9a3412] dark:text-[#d97757] font-medium">
        02 / {locale === 'id' ? 'Karya aktif' : 'Live work'}
      </div>
      <h2 class="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#161513] dark:text-[#f4f0e8]">
        {locale === 'id'
          ? 'Karya yang sudah live & bisa langsung dicoba'
          : 'Live work you can test right now'}
      </h2>
      <p class="text-sm sm:text-base text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed">
        {locale === 'id'
          ? 'Setiap aplikasi di bawah ini berjalan di browser dan dapat langsung diuji untuk melihat kualitas eksekusi serta performa nyata.'
          : 'Every application below runs live in the browser so you can inspect execution quality and speed firsthand.'}
      </p>
    </div>

    <!-- Live Spotlights (Only Ready, Verifiable Work) -->
    <div class="space-y-8">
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
    </div>
  </div>
</section>

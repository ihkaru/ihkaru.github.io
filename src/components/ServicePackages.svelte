<script lang="ts">
  import type { Locale, ProjectItem } from '../types/portfolio';
  import { projects } from '../data/projects';
  import { servicePackages } from '../data/services';
  import Badge from '../lib/components/ui/badge.svelte';
  import { MessageSquare } from 'lucide-svelte';

  interface Props {
    locale: Locale;
    onOpenModal: (project: ProjectItem) => void;
  }

  let { locale, onOpenModal }: Props = $props();

  const starterPackages = servicePackages.filter((p) => p.tier === 'starter');
  const customPackage = servicePackages.find((p) => p.tier === 'custom');

  function openProof(projectId: string) {
    const found = projects.find((p) => p.id === projectId);
    if (found) onOpenModal(found);
  }
</script>

<section id="layanan" data-rv-section class="py-12 sm:py-16 border-b border-[#d6cfc2] dark:border-[#2e2a26]">
  <div class="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
    <div class="max-w-2xl space-y-2.5">
      <div class="font-mono text-xs text-[#9a3412] dark:text-[#d97757] font-medium">
        01 / {locale === 'id' ? 'Layanan & model kerja' : 'Services & engagement'}
      </div>
      <h2 class="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#161513] dark:text-[#f4f0e8]">
        {locale === 'id'
          ? 'Pilih dari masalah yang paling mendesak di tim Anda'
          : 'Start from your most urgent operational bottleneck'}
      </h2>
      <p class="text-sm sm:text-base text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed">
        {locale === 'id'
          ? 'Setiap proyek dimulai dari sesi scoping singkat agar solusi tepat sasaran. Investasi ditetapkan secara transparan berdasarkan kompleksitas dan dampak bisnis, bukan tarif template.'
          : 'Every engagement starts with a brief scoping discussion so the build fits your exact workflow. Investment is quoted transparently based on complexity and business impact, never flat commodity templates.'}
      </p>
    </div>

    <!-- Band 1: Hairline-Divided 2-Column Editorial Ledger (Zero Floating Boxes / Zero Tinted Icon Squares) -->
    <div class="grid grid-cols-1 md:grid-cols-2 border-y border-[#d6cfc2] dark:border-[#2e2a26] md:divide-x divide-y md:divide-y-0 divide-[#d6cfc2] dark:divide-[#2e2a26]">
      {#each starterPackages as pkg, idx (pkg.id)}
        <div
          data-rv-frame
          class={`flex flex-col justify-between py-7 space-y-6 ${
            idx === 0 ? 'md:pr-8' : 'md:pl-8'
          }`}
        >
          <div class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">
                01.{idx + 1}
              </span>
              <div data-rv-frame><Badge variant="emerald">{pkg.engagement[locale]}</Badge></div>
            </div>

            <div class="space-y-2">
              <h3 class="font-display text-2xl font-medium text-[#161513] dark:text-[#f4f0e8] leading-snug">
                {pkg.title[locale]}
              </h3>
              <p class="text-sm text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed">
                {pkg.problem[locale]}
              </p>
            </div>

            <ul class="space-y-2.5 pt-3 border-t border-[#e2dcd0] dark:border-[#26231f] text-sm text-[#161513] dark:text-[#e7e2d9]">
              {#each pkg.deliverables[locale] as item}
                <li class="flex items-start gap-2.5">
                  <span class="font-mono text-xs text-[#9a3412] dark:text-[#d97757] mt-1 shrink-0" aria-hidden="true">/</span>
                  <span>{item}</span>
                </li>
              {/each}
            </ul>
          </div>

          <div class="space-y-2.5 pt-2">
            {#each pkg.proofProjectIds as pid, pIdx}
              <button
                data-rv-frame
                type="button"
                onclick={() => openProof(pid)}
                class="w-full inline-flex items-center justify-center rounded-md border border-[#c7bfb0] bg-[#faf8f3] px-3.5 py-2.5 font-mono text-xs font-medium text-[#161513] hover:border-[#1b4332] hover:text-[#1b4332] dark:border-[#332f2a] dark:bg-[#1a1816] dark:text-[#f4f0e8] dark:hover:border-[#d97757] transition-colors min-h-[44px]"
              >
                {pkg.proofLabels[pIdx][locale]}
              </button>
            {/each}

            <a
              data-rv-frame
              href={`https://wa.me/6289625345646?text=${encodeURIComponent(`Halo Ihza, saya tertarik berdiskusi mengenai "${pkg.title.id}".`)}`}
              target="_blank"
              rel="noopener noreferrer"
              class="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#1b4332] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#143326] dark:bg-[#d97757] dark:text-[#121110] dark:hover:bg-[#e68767] transition-colors min-h-[44px]"
            >
              <MessageSquare class="h-4 w-4" aria-hidden="true" />
              <span>{locale === 'id' ? 'Diskusikan Kebutuhan Anda' : 'Discuss Your Scope'}</span>
            </a>
          </div>
        </div>
      {/each}
    </div>

    <!-- Band 2: Inverted High-Contrast Custom Editorial Band -->
    {#if customPackage}
      <div data-rv-frame class="rounded-md bg-[#161513] text-[#f4f0e8] p-6 sm:p-8 dark:bg-[#1e1b18] dark:border dark:border-[#332f2a]">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-7 space-y-4">
            <div class="flex flex-wrap items-center gap-3">
              <span class="font-mono text-xs text-[#d97757]">01.3 / Custom Scope</span>
              <span class="rounded-sm border border-[#4a433c] px-2 py-0.5 font-mono text-[11px] text-[#e7e2d9]">
                {customPackage.engagement[locale]}
              </span>
            </div>

            <div class="space-y-2">
              <h3 class="font-display text-2xl sm:text-3xl font-medium text-[#f4f0e8] leading-snug">
                {customPackage.title[locale]}
              </h3>
              <p class="text-sm text-[#cfc8bc] font-reading leading-relaxed">
                {customPackage.problem[locale]}
              </p>
            </div>

            <ul class="space-y-2 pt-2 text-sm text-[#e7e2d9]">
              {#each customPackage.deliverables[locale] as item}
                <li class="flex items-start gap-2.5">
                  <span class="font-mono text-xs text-[#d97757] mt-1 shrink-0" aria-hidden="true">/</span>
                  <span>{item}</span>
                </li>
              {/each}
            </ul>
          </div>

          <div class="lg:col-span-5 flex flex-col gap-2.5 lg:pt-2">
            {#each customPackage.proofProjectIds as pid, idx}
              <button
                data-rv-frame
                type="button"
                onclick={() => openProof(pid)}
                class="w-full inline-flex items-center justify-center rounded-md border border-[#3d3731] bg-[#211e1b] px-4 py-2.5 font-mono text-xs font-medium text-[#f4f0e8] hover:border-[#d97757] transition-colors min-h-[44px]"
              >
                {customPackage.proofLabels[idx][locale]}
              </button>
            {/each}

            <a
              data-rv-frame
              href={`https://wa.me/6289625345646?text=${encodeURIComponent(`Halo Ihza, saya ingin konsultasi kebutuhan custom "${customPackage.title.id}".`)}`}
              target="_blank"
              rel="noopener noreferrer"
              class="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#d97757] px-4 py-3 text-sm font-semibold text-[#121110] hover:bg-[#e68767] transition-colors min-h-[44px]"
            >
              <MessageSquare class="h-4 w-4" aria-hidden="true" />
              <span>{locale === 'id' ? 'Jadwalkan Scoping via WhatsApp' : 'Schedule Scoping on WhatsApp'}</span>
            </a>
          </div>
        </div>
      </div>
    {/if}

    <div class="pt-4 border-t border-[#d6cfc2] dark:border-[#2e2a26] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <p class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">
        {locale === 'id'
          ? 'Skema kerja: Scoping awal (gratis) -> Proposal & nilai investasi tetap -> Build & pratinjau -> Serah terima penuh.'
          : 'Engagement flow: Initial scoping (free) -> Fixed proposal & milestones -> Build & preview -> Full handover.'}
      </p>
      <a
        href="https://wa.me/6289625345646?text=Halo%20Ihza%2C%20saya%20mau%20minta%20audit%20singkat%20alur%20kerja%20manual%20saya."
        target="_blank"
        rel="noopener noreferrer"
        class="font-mono text-xs font-semibold text-[#1b4332] underline underline-offset-4 hover:text-[#143326] dark:text-[#d97757] shrink-0 min-h-[44px] inline-flex items-center"
      >
        {locale === 'id' ? 'Atau kirim 1 contoh file untuk audit gratis' : 'Or send 1 sample file for a free audit'}
      </a>
    </div>
  </div>
</section>

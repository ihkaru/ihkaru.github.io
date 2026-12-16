<script lang="ts">
  import type { Locale, ProjectItem } from '../types/portfolio';
  import { projects } from '../data/projects';
  import { servicePackages } from '../data/services';
  import Badge from '../lib/components/ui/badge.svelte';
  import { MessageSquare, FileSpreadsheet, Globe, Bot, ArrowUpRight, CheckCircle2 } from 'lucide-svelte';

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

<section id="layanan" class="py-12 sm:py-16 border-b border-stone-200 dark:border-neutral-900">
  <div class="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
    <div class="max-w-2xl space-y-2">
      <div class="font-mono text-xs uppercase tracking-wider text-emerald-800 dark:text-emerald-400 font-semibold">
        {locale === 'id' ? 'Paket Layanan & Estimasi Biaya' : 'Service Scope & Pricing'}
      </div>
      <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
        {locale === 'id'
          ? 'Pilih dari masalah yang paling mendesak di tim Anda'
          : 'Start from your most urgent operational bottleneck'}
      </h2>
      <p class="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-reading leading-relaxed">
        {locale === 'id'
          ? 'Paket ringan cocok untuk mulai cepat dan hemat biaya server. Kebutuhan bot WhatsApp atau aplikasi lapangan dikerjakan berdasarkan scope yang disepakati.'
          : 'Starter packages ship fast with zero monthly hosting bills. Custom WhatsApp bots and field apps are scoped transparently.'}
      </p>
    </div>

    <!-- Band 1: 2 Starter Tiers -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      {#each starterPackages as pkg (pkg.id)}
        <div
          class="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 space-y-5 dark:border-neutral-800 dark:bg-neutral-900/50"
        >
          <div class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="h-10 w-10 rounded-lg border border-emerald-700/20 bg-emerald-50 flex items-center justify-center text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400">
                {#if pkg.icon === 'web'}
                  <Globe class="h-5 w-5" aria-hidden="true" />
                {:else}
                  <FileSpreadsheet class="h-5 w-5" aria-hidden="true" />
                {/if}
              </div>
              <Badge variant="emerald">{pkg.price[locale]}</Badge>
            </div>

            <div class="space-y-2">
              <h3 class="text-lg sm:text-xl font-bold text-neutral-950 dark:text-white leading-snug">
                {pkg.title[locale]}
              </h3>
              <p class="text-sm text-neutral-600 dark:text-neutral-300 font-reading leading-relaxed">
                {pkg.problem[locale]}
              </p>
            </div>

            <ul class="space-y-2.5 pt-3 border-t border-stone-200 dark:border-neutral-800 text-sm text-neutral-700 dark:text-neutral-300">
              {#each pkg.deliverables[locale] as item}
                <li class="flex items-start gap-2.5">
                  <CheckCircle2 class="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              {/each}
            </ul>
          </div>

          <div class="space-y-2.5 pt-2">
            {#each pkg.proofProjectIds as pid, idx}
              <button
                type="button"
                onclick={() => openProof(pid)}
                class="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-stone-50 px-3.5 py-2.5 font-mono text-xs font-medium text-neutral-800 hover:border-emerald-700 hover:text-emerald-800 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200 dark:hover:border-emerald-500/50 dark:hover:text-emerald-300 transition-colors min-h-[44px]"
              >
                <span>{pkg.proofLabels[idx][locale]}</span>
                <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            {/each}

            <a
              href={`https://wa.me/6289625345646?text=${encodeURIComponent(`Halo Ihza, saya tertarik diskusi paket "${pkg.title.id}".`)}`}
              target="_blank"
              rel="noopener noreferrer"
              class="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-500 dark:text-neutral-950 dark:hover:bg-emerald-400 transition-colors min-h-[44px]"
            >
              <MessageSquare class="h-4 w-4" aria-hidden="true" />
              <span>{locale === 'id' ? 'Diskusi Paket Ini di WhatsApp' : 'Discuss on WhatsApp'}</span>
            </a>
          </div>
        </div>
      {/each}
    </div>

    <!-- Band 2: Full-Width Custom Tier -->
    {#if customPackage}
      <div
        class="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-neutral-800 dark:bg-neutral-900/50"
      >
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-7 space-y-4">
            <div class="flex flex-wrap items-center gap-3">
              <div class="h-10 w-10 rounded-lg border border-emerald-700/20 bg-emerald-50 flex items-center justify-center text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400">
                <Bot class="h-5 w-5" aria-hidden="true" />
              </div>
              <Badge variant="outline">{customPackage.price[locale]}</Badge>
            </div>

            <div class="space-y-2">
              <h3 class="text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white leading-snug">
                {customPackage.title[locale]}
              </h3>
              <p class="text-sm text-neutral-600 dark:text-neutral-300 font-reading leading-relaxed">
                {customPackage.problem[locale]}
              </p>
            </div>

            <ul class="space-y-2 pt-2 text-sm text-neutral-700 dark:text-neutral-300">
              {#each customPackage.deliverables[locale] as item}
                <li class="flex items-start gap-2.5">
                  <CheckCircle2 class="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              {/each}
            </ul>
          </div>

          <div class="lg:col-span-5 flex flex-col gap-2.5 lg:pt-2">
            {#each customPackage.proofProjectIds as pid, idx}
              <button
                type="button"
                onclick={() => openProof(pid)}
                class="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 font-mono text-xs font-medium text-neutral-800 hover:border-emerald-700 hover:text-emerald-800 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200 dark:hover:border-emerald-500/50 dark:hover:text-emerald-300 transition-colors min-h-[44px]"
              >
                <span>{customPackage.proofLabels[idx][locale]}</span>
                <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            {/each}

            <a
              href={`https://wa.me/6289625345646?text=${encodeURIComponent(`Halo Ihza, saya ingin konsultasi kebutuhan custom "${customPackage.title.id}".`)}`}
              target="_blank"
              rel="noopener noreferrer"
              class="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-neutral-900 px-4 py-3 text-sm font-semibold text-white hover:bg-neutral-800 dark:bg-emerald-500 dark:text-neutral-950 dark:hover:bg-emerald-400 transition-colors min-h-[44px]"
            >
              <MessageSquare class="h-4 w-4" aria-hidden="true" />
              <span>{locale === 'id' ? 'Konsultasi Kebutuhan Custom' : 'Scope Custom Build'}</span>
            </a>
          </div>
        </div>
      </div>
    {/if}
  </div>
</section>

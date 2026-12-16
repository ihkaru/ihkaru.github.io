<script lang="ts">
  import type { Locale } from '../types/portfolio';
  import { workflowSteps, faqItems } from '../data/services';
  import { ChevronDown } from 'lucide-svelte';

  interface Props {
    locale: Locale;
  }

  let { locale }: Props = $props();
  let openFaqId = $state<string | null>(faqItems[0]?.id ?? null);

  function toggleFaq(id: string) {
    openFaqId = openFaqId === id ? null : id;
  }
</script>

<section id="alur" class="py-12 sm:py-16 border-b border-stone-200 dark:border-neutral-900">
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <!-- Left: 4-Step Typographic Process -->
      <div class="lg:col-span-5 space-y-6">
        <div class="space-y-2">
          <div class="font-mono text-xs uppercase tracking-wider text-emerald-800 dark:text-emerald-400 font-semibold">
            {locale === 'id' ? 'Alur Kerja' : 'How We Work'}
          </div>
          <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
            {locale === 'id' ? 'Dari chat WA sampai sistem online' : 'From WhatsApp chat to live system'}
          </h2>
        </div>

        <ol class="divide-y divide-stone-200 border-y border-stone-200 dark:divide-neutral-800 dark:border-neutral-800">
          {#each workflowSteps as item (item.step)}
            <li class="py-4 flex items-start gap-4">
              <span class="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400 shrink-0 pt-0.5">
                {item.step}
              </span>
              <div class="space-y-1">
                <h3 class="text-sm sm:text-base font-bold text-neutral-950 dark:text-white">
                  {item.title[locale]}
                </h3>
                <p class="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 font-reading leading-relaxed">
                  {item.detail[locale]}
                </p>
              </div>
            </li>
          {/each}
        </ol>
      </div>

      <!-- Right: Practical Indonesia Buyer FAQ -->
      <div class="lg:col-span-7 space-y-6">
        <div class="space-y-2">
          <div class="font-mono text-xs uppercase tracking-wider text-emerald-800 dark:text-emerald-400 font-semibold">
            {locale === 'id' ? 'Pertanyaan Umum' : 'Frequently Asked Questions'}
          </div>
          <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
            {locale === 'id' ? 'Hal yang sering ditanyakan klien' : 'Common client questions'}
          </h2>
        </div>

        <div class="space-y-3">
          {#each faqItems as faq (faq.id)}
            {@const isOpen = openFaqId === faq.id}
            <div class="rounded-xl border border-stone-200 bg-white dark:border-neutral-800 dark:bg-neutral-900/50 overflow-hidden">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`panel-${faq.id}`}
                onclick={() => toggleFaq(faq.id)}
                class="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-semibold text-neutral-950 dark:text-white hover:bg-stone-50 dark:hover:bg-neutral-900 transition-colors min-h-[44px]"
              >
                <span>{faq.question[locale]}</span>
                <ChevronDown
                  class={`h-4 w-4 text-neutral-500 shrink-0 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {#if isOpen}
                <div
                  id={`panel-${faq.id}`}
                  class="px-5 pb-4 pt-1 text-sm text-neutral-600 dark:text-neutral-300 font-reading leading-relaxed border-t border-stone-100 dark:border-neutral-800/80"
                >
                  {faq.answer[locale]}
                </div>
              {/if}
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>

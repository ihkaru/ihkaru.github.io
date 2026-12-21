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

<section id="alur" data-rv-section class="py-12 sm:py-16 border-b border-[#d6cfc2] dark:border-[#2e2a26]">
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <!-- Left: 4-Step Typographic Process -->
      <div class="lg:col-span-5 space-y-6">
        <div class="space-y-2">
          <div class="font-mono text-xs text-[#9a3412] dark:text-[#d97757] font-medium">
            03 / {locale === 'id' ? 'Alur kerja' : 'How we work'}
          </div>
          <h2 class="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#161513] dark:text-[#f4f0e8]">
            {locale === 'id' ? 'Dari chat WA sampai sistem online' : 'From WhatsApp chat to live system'}
          </h2>
        </div>

        <ol class="divide-y divide-[#d6cfc2] border-y border-[#d6cfc2] dark:divide-[#2e2a26] dark:border-[#2e2a26]">
          {#each workflowSteps as item (item.step)}
            <li data-rv-frame class="py-4 flex items-start gap-4">
              <span class="font-mono text-xs font-semibold text-[#9a3412] dark:text-[#d97757] shrink-0 pt-1">
                {item.step}
              </span>
              <div class="space-y-1">
                <h3 class="text-sm sm:text-base font-semibold text-[#161513] dark:text-[#f4f0e8]">
                  {item.title[locale]}
                </h3>
                <p class="text-xs sm:text-sm text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed">
                  {item.detail[locale]}
                </p>
              </div>
            </li>
          {/each}
        </ol>
      </div>

      <!-- Right: Hairline-Divided Buyer FAQ (No Floating Box Walls) -->
      <div class="lg:col-span-7 space-y-6">
        <div class="space-y-2">
          <div class="font-mono text-xs text-[#9a3412] dark:text-[#d97757] font-medium">
            {locale === 'id' ? 'Pertanyaan umum' : 'Frequently asked questions'}
          </div>
          <h2 class="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#161513] dark:text-[#f4f0e8]">
            {locale === 'id' ? 'Hal yang sering ditanyakan klien' : 'Common client questions'}
          </h2>
        </div>

        <div class="divide-y divide-[#d6cfc2] border-y border-[#d6cfc2] dark:divide-[#2e2a26] dark:border-[#2e2a26]">
          {#each faqItems as faq (faq.id)}
            {@const isOpen = openFaqId === faq.id}
            <div data-rv-frame>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`panel-${faq.id}`}
                onclick={() => toggleFaq(faq.id)}
                class="w-full flex items-center justify-between gap-4 py-4 text-left text-sm sm:text-base font-semibold text-[#161513] dark:text-[#f4f0e8] hover:text-[#1b4332] dark:hover:text-[#d97757] transition-colors min-h-[44px]"
              >
                <span>{faq.question[locale]}</span>
                <ChevronDown
                  class={`h-4 w-4 text-[#524d46] dark:text-[#a8a29e] shrink-0 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {#if isOpen}
                <div
                  id={`panel-${faq.id}`}
                  class="pb-4 text-sm text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed"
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

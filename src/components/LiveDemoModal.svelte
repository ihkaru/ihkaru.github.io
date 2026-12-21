<script lang="ts">
  import type { Locale } from '../types/portfolio';
  import { ArrowUpRight, X } from 'lucide-svelte';

  export interface LiveDemoTarget {
    title: string;
    vertical: string;
    url: string;
  }

  interface Props {
    demo: LiveDemoTarget | null;
    locale: Locale;
    onClose: () => void;
  }

  let { demo, locale, onClose }: Props = $props();
  let isLoading = $state(true);

  $effect(() => {
    if (demo) {
      isLoading = true;
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  });
</script>

<svelte:window
  onkeydown={(e) => {
    if (demo && e.key === 'Escape') onClose();
  }}
/>

{#if demo}
  <div
    class="fixed inset-0 z-[70] bg-black/75 flex items-center justify-center p-2 sm:p-5"
    role="dialog"
    aria-modal="true"
    aria-labelledby="live-demo-title"
  >
    <button
      type="button"
      onclick={onClose}
      class="absolute inset-0 w-full h-full cursor-default"
      aria-label={locale === 'id' ? 'Tutup pratinjau demo' : 'Close demo preview'}
    ></button>
    <div class="relative z-10 w-full max-w-6xl h-[90vh] flex flex-col rounded-md border border-[#d6cfc2] bg-[#f4f0e8] overflow-hidden shadow-2xl dark:border-[#2e2a26] dark:bg-[#121110]">
      <div class="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[#d6cfc2] bg-[#faf8f3] dark:border-[#2e2a26] dark:bg-[#1a1816]">
        <div class="min-w-0">
          <div id="live-demo-title" class="font-display text-base sm:text-lg font-medium truncate text-[#161513] dark:text-[#f4f0e8]">
            {demo.title}
          </div>
          <div class="font-mono text-[11px] text-[#524d46] dark:text-[#a8a29e] truncate">
            {demo.vertical}
          </div>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          <a
            href={demo.url}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 rounded-sm border border-[#c7bfb0] bg-[#f4f0e8] px-3 py-2 font-mono text-xs text-[#161513] hover:border-[#1b4332] dark:border-[#332f2a] dark:bg-[#121110] dark:text-[#f4f0e8] min-h-[44px]"
          >
            <span class="hidden sm:inline">{locale === 'id' ? 'Tab Penuh' : 'Open Full'}</span>
            <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onclick={onClose}
            class="inline-flex items-center justify-center rounded-sm border border-[#c7bfb0] bg-[#f4f0e8] p-2 text-[#161513] hover:border-[#9a3412] dark:border-[#332f2a] dark:bg-[#121110] dark:text-[#f4f0e8] min-h-[44px] min-w-[44px]"
            aria-label={locale === 'id' ? 'Tutup pratinjau demo' : 'Close demo preview'}
          >
            <X class="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div class="relative flex-grow bg-[#ebe5da] dark:bg-[#121110]">
        {#if isLoading}
          <div class="absolute inset-0 flex items-center justify-center font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">
            {locale === 'id' ? 'Memuat demo interaktif...' : 'Loading interactive demo...'}
          </div>
        {/if}
        <iframe
          src={demo.url}
          title={demo.title}
          class="w-full h-full border-0 relative z-10"
          onload={() => (isLoading = false)}
        ></iframe>
      </div>
    </div>
  </div>
{/if}

<script lang="ts">
  import type { ThemeMode } from '../types';
  import { Sun, Moon, ArrowLeft } from 'lucide-svelte';

  interface Props {
    theme: ThemeMode;
    onToggleTheme: () => void;
  }

  let { theme, onToggleTheme }: Props = $props();
</script>

<header
  class="sticky top-0 z-40 w-full border-b border-[#d6cfc2] bg-[#f4f0e8]/92 backdrop-blur-md dark:border-[#2e2a26] dark:bg-[#121110]/90 transition-colors"
>
  <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
    <div class="flex items-center gap-3 min-w-0">
      <a
        href="/"
        class="flex items-baseline font-display text-2xl font-medium tracking-tight text-[#161513] dark:text-[#f4f0e8] hover:text-[#1b4332] dark:hover:text-[#d97757] transition-colors min-h-[44px] py-2 shrink-0"
      >
        <span>ihkaru</span><span class="text-[#9a3412] dark:text-[#d97757]">.</span>
      </a>
      <span class="text-[#c7bfb0] dark:text-[#3d3731]" aria-hidden="true">/</span>
      <span class="font-mono text-xs sm:text-sm font-medium text-[#524d46] dark:text-[#a8a29e] truncate">
        Rekap Cepat
      </span>
    </div>

    <div class="flex items-center gap-2">
      <a
        href="/"
        class="inline-flex items-center gap-1.5 rounded-md border border-[#d6cfc2] bg-[#faf8f3] px-3 py-2 text-xs font-medium text-[#161513] hover:border-[#1b4332] dark:border-[#2e2a26] dark:bg-[#1a1816] dark:text-[#f4f0e8] transition-colors min-h-[44px]"
      >
        <ArrowLeft class="h-3.5 w-3.5" aria-hidden="true" />
        <span class="hidden sm:inline">Kembali ke Portofolio</span>
        <span class="sm:hidden">Portofolio</span>
      </a>

      <button
        type="button"
        onclick={onToggleTheme}
        class="inline-flex items-center justify-center rounded-md border border-[#d6cfc2] bg-[#faf8f3] p-2 text-[#524d46] hover:border-[#161513] hover:text-[#161513] dark:border-[#2e2a26] dark:bg-[#1a1816] dark:text-[#a8a29e] dark:hover:border-[#f4f0e8] transition-colors min-h-[44px] min-w-[44px]"
        aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
      >
        {#if theme === 'dark'}
          <Sun class="h-4 w-4" aria-hidden="true" />
        {:else}
          <Moon class="h-4 w-4" aria-hidden="true" />
        {/if}
      </button>
    </div>
  </div>
</header>

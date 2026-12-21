<script lang="ts">
  import type { Locale } from '../../types/portfolio';
  import MotionToggleButton from '../atoms/MotionToggleButton.svelte';
  import { MousePointer2, Pause, Play, RotateCcw } from 'lucide-svelte';

  interface Props {
    locale: Locale;
    enabled: boolean;
    activeHands: number;
    onReplay: () => void;
    onToggleEnabled: () => void;
  }

  let {
    locale,
    enabled,
    activeHands,
    onReplay,
    onToggleEnabled
  }: Props = $props();
</script>

<aside
  class="fixed bottom-4 right-4 z-40 inline-flex items-center gap-0.5 rounded-md border border-[#d6cfc2] bg-[#faf8f3]/92 p-0.5 shadow-sm backdrop-blur-md opacity-85 hover:opacity-100 focus-within:opacity-100 transition-opacity dark:border-[#332f2a] dark:bg-[#1a1816]/92"
  aria-label={locale === 'id' ? 'Kontrol animasi kursor live' : 'Live cursor build controls'}
>
  {#if activeHands > 0}
    <span
      class="inline-flex items-center gap-1.5 pl-2.5 pr-1.5 font-mono text-[11px] text-[#9a3412] dark:text-[#d97757] select-none"
      aria-live="polite"
    >
      <MousePointer2 class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span class="tabular-nums">{activeHands}</span>
    </span>
  {/if}

  <MotionToggleButton
    onclick={onReplay}
    ariaLabel={locale === 'id' ? 'Ulangi animasi bangun halaman' : 'Replay live build animation'}
    title={locale === 'id' ? 'Ulangi animasi' : 'Replay animation'}
  >
    <RotateCcw class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    <span class="hidden sm:inline">{locale === 'id' ? 'Ulangi' : 'Replay'}</span>
  </MotionToggleButton>

  <MotionToggleButton
    onclick={onToggleEnabled}
    active={!enabled}
    ariaLabel={enabled
      ? locale === 'id'
        ? 'Matikan animasi kursor'
        : 'Pause cursor animation'
      : locale === 'id'
        ? 'Aktifkan animasi kursor'
        : 'Enable cursor animation'}
    title={enabled
      ? locale === 'id'
        ? 'Jeda animasi'
        : 'Pause animation'
      : locale === 'id'
        ? 'Aktifkan animasi'
        : 'Enable animation'}
  >
    {#if enabled}
      <Pause class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    {:else}
      <Play class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    {/if}
    <span class="hidden sm:inline">
      {enabled ? (locale === 'id' ? 'Jeda' : 'Pause') : locale === 'id' ? 'Aktifkan' : 'Play'}
    </span>
  </MotionToggleButton>
</aside>

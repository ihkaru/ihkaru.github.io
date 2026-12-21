<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    onclick: () => void;
    ariaLabel: string;
    title?: string;
    active?: boolean;
    children: Snippet;
  }

  let {
    onclick,
    ariaLabel,
    title,
    active = false,
    children
  }: Props = $props();
</script>

<button
  type="button"
  {onclick}
  aria-label={ariaLabel}
  aria-pressed={active}
  {title}
  class={`inline-flex items-center justify-center gap-1.5 rounded-sm px-2.5 text-xs font-mono font-medium transition-colors min-h-[44px] min-w-[44px] whitespace-nowrap ${
    active
      ? 'bg-[#1b4332] text-white dark:bg-[#d97757] dark:text-[#121110]'
      : 'text-[#161513] hover:bg-[#ebe5da] dark:text-[#f4f0e8] dark:hover:bg-[#2a2622]'
  }`}
>
  {@render children()}
</button>

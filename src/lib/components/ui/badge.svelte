<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../../utils';

  interface Props {
    class?: string;
    variant?: 'default' | 'secondary' | 'outline' | 'emerald' | 'amber';
    children?: Snippet;
  }

  let { class: className = '', variant = 'default', children }: Props = $props();

  const variantStyles: Record<string, string> = {
    default:
      'border-[#161513] bg-[#161513] text-[#f4f0e8] dark:border-[#f4f0e8] dark:bg-[#f4f0e8] dark:text-[#121110]',
    secondary:
      'border-[#d6cfc2] bg-[#ebe5da] text-[#161513] dark:border-[#2e2a26] dark:bg-[#1a1816] dark:text-[#f4f0e8]',
    outline:
      'border-[#cfc6b7] bg-transparent text-[#524d46] dark:border-[#332f2a] dark:text-[#a8a29e]',
    emerald:
      'border-[#1b4332]/30 bg-[#1b4332]/8 text-[#1b4332] dark:border-[#d97757]/40 dark:bg-[#d97757]/12 dark:text-[#e69a7e]',
    amber:
      'border-[#9a3412]/30 bg-[#9a3412]/8 text-[#9a3412] dark:border-[#d97757]/35 dark:bg-[#d97757]/10 dark:text-[#e69a7e]'
  };
</script>

<div
  class={cn(
    'inline-flex items-center rounded-sm border px-2 py-0.5 text-[11px] font-medium font-mono transition-colors',
    variantStyles[variant] || variantStyles.default,
    className
  )}
>
  {#if children}
    {@render children()}
  {/if}
</div>

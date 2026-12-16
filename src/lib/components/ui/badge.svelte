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
      'border-transparent bg-neutral-900 text-white dark:bg-neutral-800 dark:text-neutral-100',
    secondary:
      'border-transparent bg-stone-200 text-neutral-800 dark:bg-neutral-900 dark:text-neutral-300',
    outline:
      'border-stone-300 text-neutral-700 dark:border-neutral-800 dark:text-neutral-300',
    emerald:
      'border-emerald-700/25 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300',
    amber:
      'border-amber-700/25 bg-amber-50 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300'
  };
</script>

<div
  class={cn(
    'inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold font-mono transition-colors',
    variantStyles[variant] || variantStyles.default,
    className
  )}
>
  {#if children}
    {@render children()}
  {/if}
</div>

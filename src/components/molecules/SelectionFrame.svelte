<script lang="ts">
  import SelectionCornerHandle from '../atoms/SelectionCornerHandle.svelte';

  interface Props {
    width?: number;
    height?: number;
    variant?: 'default' | 'text' | 'clash';
    leaving?: boolean;
    class?: string;
  }

  let {
    width,
    height,
    variant = 'default',
    leaving = false,
    class: className = ''
  }: Props = $props();

  const variantClass = $derived(
    variant === 'text' ? 'rv-text' : variant === 'clash' ? 'rv-clash' : ''
  );
</script>

<div
  class={`rv-frame ${variantClass} ${leaving ? 'rv-leaving' : ''} ${className}`}
  aria-hidden="true"
>
  <SelectionCornerHandle position="tl" />
  <SelectionCornerHandle position="tr" />
  <SelectionCornerHandle position="bl" />
  <SelectionCornerHandle position="br" />
  {#if width !== undefined && height !== undefined}
    <span class="rv-badge">{Math.round(width)} × {Math.round(height)}</span>
  {/if}
</div>

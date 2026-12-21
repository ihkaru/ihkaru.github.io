<script lang="ts">
  interface Props {
    orientation?: 'vertical' | 'horizontal';
    full?: boolean;
    class?: string;
  }

  let {
    orientation = 'vertical',
    full = false,
    class: className = ''
  }: Props = $props();
</script>

<div
  class={`rv-guide ${orientation === 'horizontal' ? 'rv-across' : ''} ${full ? 'is-full' : ''} ${className}`}
  aria-hidden="true"
></div>

<script lang="ts">
  interface Props {
    position: 'tl' | 'tr' | 'bl' | 'br';
  }

  let { position }: Props = $props();
</script>

<i class={position} aria-hidden="true"></i>

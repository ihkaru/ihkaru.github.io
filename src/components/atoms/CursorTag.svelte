<script lang="ts">
  interface Props {
    label: string;
    tiltDeg?: number;
  }

  let { label, tiltDeg = 0 }: Props = $props();
</script>

<span
  class="rv-tag"
  style={tiltDeg ? `rotate: ${tiltDeg}deg;` : undefined}
  aria-hidden="true"
>
  {label}
</span>

<script lang="ts">
  interface Props {
    value: number;
    format?: string;
    prefix?: string;
    suffix?: string;
    class?: string;
  }

  let {
    value,
    format,
    prefix = '',
    suffix = '',
    class: className = ''
  }: Props = $props();

  const template = $derived(format ?? String(value));
</script>

<span
  class={`inline-block tabular-nums ${className}`}
  data-rv-count={template}
  data-rv-target={String(value)}
  data-rv-format={template}
  data-rv-prefix={prefix}
  data-rv-suffix={suffix}
>
  {prefix}{template}{suffix}
</span>

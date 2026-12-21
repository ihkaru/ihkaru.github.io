<script lang="ts">
  interface Props {
    class?: string;
  }

  let { class: className = '' }: Props = $props();
</script>

<span class={`inline-flex items-baseline font-display font-medium tracking-tight ${className}`}>
  <span>ihkaru</span><span class="text-[#9a3412] dark:text-[#d97757]">.</span>
</span>

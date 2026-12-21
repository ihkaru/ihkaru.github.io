<script lang="ts">
  import CursorGlyph from '../atoms/CursorGlyph.svelte';
  import CursorTag from '../atoms/CursorTag.svelte';
  import type { CursorColor, ToolKind } from '../../lib/motion/types';

  interface Props {
    color: CursorColor;
    name: string;
    tool?: ToolKind;
    down?: boolean;
    tiltDeg?: number;
    class?: string;
  }

  let {
    color,
    name,
    tool = 'arrow',
    down = false,
    tiltDeg = 0,
    class: className = ''
  }: Props = $props();
</script>

<i
  class={`rv-hand k-${color} ${down ? 'is-down' : ''} ${className}`}
  data-tool={tool}
  aria-hidden="true"
>
  <CursorGlyph {tool} />
  <CursorTag label={name} {tiltDeg} />
</i>

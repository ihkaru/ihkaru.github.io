<script lang="ts">
  import { TOOL_HOTSPOTS, TOOL_SVG_BODY } from '../../lib/motion/palette';
  import type { ToolKind } from '../../lib/motion/types';

  interface Props {
    tool: ToolKind;
    angleRad?: number;
  }

  let { tool = 'arrow', angleRad = 0 }: Props = $props();
  const hotspot = $derived(TOOL_HOTSPOTS[tool]);
</script>

<span
  class="rv-icon"
  style={`transform-origin: ${hotspot.x}px ${hotspot.y}px; ${angleRad ? `rotate: ${angleRad}rad;` : ''}`}
  aria-hidden="true"
>
  <svg viewBox="0 0 16 16" aria-hidden="true">
    {@html TOOL_SVG_BODY[tool]}
  </svg>
</span>

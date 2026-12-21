<script lang="ts">
  import { onMount, tick } from 'svelte';
  import type { Snippet } from 'svelte';
  import { createChoreographer, type Choreographer } from '../../lib/motion/choreographer';
  import type { ChoreographyStatus } from '../../lib/motion/types';

  interface Props {
    viewKey: string;
    enabled: boolean;
    replaySignal: number;
    onStatusChange?: (status: ChoreographyStatus) => void;
    children: Snippet;
  }

  let {
    viewKey,
    enabled,
    replaySignal,
    onStatusChange,
    children
  }: Props = $props();

  let stageEl = $state<HTMLElement | null>(null);
  let handsLayerEl = $state<HTMLElement | null>(null);
  let choreographer: Choreographer | null = null;
  let initialized = false;
  let lastViewKey = '';
  let lastReplaySignal = 0;

  onMount(() => {
    if (!stageEl || !handsLayerEl) return;

    choreographer = createChoreographer({
      handsLayer: handsLayerEl,
      onStatusChange
    });

    lastViewKey = viewKey;
    lastReplaySignal = replaySignal;
    initialized = true;

    if (enabled) {
      choreographer.observe(stageEl);
    } else {
      choreographer.setEnabled(false, stageEl);
    }

    const onScroll = () => choreographer?.handleScroll();
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
        choreographer?.handlePointerMove(e.clientX, e.clientY);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      choreographer?.destroy();
      choreographer = null;
      initialized = false;
    };
  });

  $effect(() => {
    const currentEnabled = enabled;
    if (!initialized || !choreographer || !stageEl) return;
    const status = choreographer.getStatus();
    if (status.enabled !== currentEnabled) {
      choreographer.setEnabled(currentEnabled, stageEl);
    }
  });

  $effect(() => {
    const currentView = viewKey;
    if (!initialized || !choreographer || !stageEl || currentView === lastViewKey) return;
    lastViewKey = currentView;
    tick().then(() => {
      if (!choreographer || !stageEl) return;
      if (enabled) {
        choreographer.replay(stageEl);
      } else {
        choreographer.setEnabled(false, stageEl);
      }
    });
  });

  $effect(() => {
    const sig = replaySignal;
    if (!initialized || !choreographer || !stageEl || sig === lastReplaySignal) return;
    lastReplaySignal = sig;
    tick().then(() => {
      if (!choreographer || !stageEl) return;
      choreographer.replay(stageEl);
    });
  });
</script>

<div bind:this={stageEl} class="flex-grow">
  {@render children()}
</div>

<div bind:this={handsLayerEl} class="rv-hands" aria-hidden="true"></div>

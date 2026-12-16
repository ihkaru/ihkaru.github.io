<script lang="ts">
  import type { ProjectIconKey } from '../types/portfolio';
  import {
    Bot,
    Database,
    Cpu,
    Shield,
    BarChart3,
    Globe,
    FileSpreadsheet,
    Calendar,
    FolderArchive,
    GraduationCap,
    Wrench
  } from 'lucide-svelte';

  interface Props {
    name?: ProjectIconKey | string;
    class?: string;
  }

  let { name = 'wrench', class: className = 'h-5 w-5' }: Props = $props();
</script>

{#if name === 'bot'}
  <Bot class={className} aria-hidden="true" />
{:else if name === 'database'}
  <Database class={className} aria-hidden="true" />
{:else if name === 'cpu'}
  <Cpu class={className} aria-hidden="true" />
{:else if name === 'shield'}
  <Shield class={className} aria-hidden="true" />
{:else if name === 'bar-chart'}
  <BarChart3 class={className} aria-hidden="true" />
{:else if name === 'globe'}
  <Globe class={className} aria-hidden="true" />
{:else if name === 'file-spreadsheet'}
  <FileSpreadsheet class={className} aria-hidden="true" />
{:else if name === 'calendar'}
  <Calendar class={className} aria-hidden="true" />
{:else if name === 'folder-archive'}
  <FolderArchive class={className} aria-hidden="true" />
{:else if name === 'graduation-cap'}
  <GraduationCap class={className} aria-hidden="true" />
{:else}
  <Wrench class={className} aria-hidden="true" />
{/if}

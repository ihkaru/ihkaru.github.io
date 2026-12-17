<script lang="ts">
  import type { RecapReport } from '../types';
  import { buildWhatsAppSummary, exportCleanCsv, exportReportPdf } from '../lib/exporters';
  import { FileDown, Table2, Copy, Check, MessageSquare, RotateCcw } from 'lucide-svelte';

  interface Props {
    report: RecapReport;
    reportTitle: string;
    sourceFileName: string;
    onResetFile: () => void;
  }

  let { report, reportTitle, sourceFileName, onResetFile }: Props = $props();

  let exportingPdf = $state(false);
  let copied = $state(false);
  let exportError = $state<string | null>(null);

  async function handlePdf() {
    exportError = null;
    exportingPdf = true;
    try {
      await exportReportPdf(report, reportTitle, sourceFileName);
    } catch (err) {
      exportError = err instanceof Error ? err.message : 'Gagal membuat file PDF.';
    } finally {
      exportingPdf = false;
    }
  }

  async function handleCopyWa() {
    exportError = null;
    const summary = buildWhatsAppSummary(report, reportTitle);
    try {
      await navigator.clipboard.writeText(summary);
      copied = true;
      setTimeout(() => {
        copied = false;
      }, 2500);
    } catch {
      exportError = 'Gagal menyalin otomatis. Anda bisa gunakan tombol Kirim via WA.';
    }
  }

  const waShareUrl = $derived(
    `https://wa.me/?text=${encodeURIComponent(buildWhatsAppSummary(report, reportTitle))}`
  );
</script>

<div class="space-y-2">
  <div class="flex flex-wrap items-center justify-between gap-2.5">
    <div class="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        disabled={exportingPdf || report.totalTransactions === 0}
        onclick={handlePdf}
        class="inline-flex items-center gap-2 rounded-md bg-[#1b4332] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#143326] disabled:opacity-50 dark:bg-[#d97757] dark:text-[#121110] dark:hover:bg-[#e68767] transition-colors min-h-[44px]"
      >
        <FileDown class="h-4 w-4" aria-hidden="true" />
        <span>{exportingPdf ? 'Menyiapkan PDF...' : 'Unduh Laporan PDF'}</span>
      </button>

      <button
        type="button"
        disabled={report.totalTransactions === 0}
        onclick={() => exportCleanCsv(report, reportTitle)}
        class="inline-flex items-center gap-2 rounded-md border border-[#c7bfb0] bg-[#faf8f3] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#161513] hover:border-[#1b4332] disabled:opacity-50 dark:border-[#332f2a] dark:bg-[#1a1816] dark:text-[#f4f0e8] min-h-[44px]"
      >
        <Table2 class="h-4 w-4" aria-hidden="true" />
        <span>Unduh CSV Bersih</span>
      </button>

      <button
        type="button"
        disabled={report.totalTransactions === 0}
        onclick={handleCopyWa}
        class="inline-flex items-center gap-2 rounded-md border border-[#c7bfb0] bg-[#faf8f3] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#161513] hover:border-[#1b4332] disabled:opacity-50 dark:border-[#332f2a] dark:bg-[#1a1816] dark:text-[#f4f0e8] min-h-[44px]"
      >
        {#if copied}
          <Check class="h-4 w-4 text-[#1b4332] dark:text-[#d97757]" aria-hidden="true" />
          <span>Ringkasan Tersalin</span>
        {:else}
          <Copy class="h-4 w-4" aria-hidden="true" />
          <span>Salin Ringkasan WA</span>
        {/if}
      </button>

      <a
        href={waShareUrl}
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-2 rounded-md border border-[#c7bfb0] bg-[#faf8f3] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#161513] hover:border-[#1b4332] dark:border-[#332f2a] dark:bg-[#1a1816] dark:text-[#f4f0e8] min-h-[44px]"
      >
        <MessageSquare class="h-4 w-4 text-[#1b4332] dark:text-[#d97757]" aria-hidden="true" />
        <span>Kirim via WA</span>
      </a>
    </div>

    <button
      type="button"
      onclick={onResetFile}
      class="inline-flex items-center gap-1.5 rounded-md border border-[#d6cfc2] px-3.5 py-2 text-xs font-mono text-[#524d46] hover:text-[#161513] hover:border-[#161513] dark:border-[#2e2a26] dark:text-[#a8a29e] dark:hover:text-[#f4f0e8] min-h-[44px]"
    >
      <RotateCcw class="h-3.5 w-3.5" aria-hidden="true" />
      <span>Ganti File</span>
    </button>
  </div>

  {#if exportError}
    <p class="text-xs text-[#9a3412] dark:text-[#d97757] font-mono">{exportError}</p>
  {/if}
</div>

<script lang="ts">
  import { onMount } from 'svelte';
  import type { CleaningOptions, ColumnMapping, LoadState, RawTable, ThemeMode } from './types';
  import { loadSpreadsheetFile } from './lib/fileLoader';
  import { detectColumns } from './lib/columnDetect';
  import { buildRecapReport } from './lib/analyzer';
  import { createKedaiKopiSample, createTokoOnlineSample } from './lib/samples';
  import ToolHeader from './components/ToolHeader.svelte';
  import UploadZone from './components/UploadZone.svelte';
  import ExportBar from './components/ExportBar.svelte';
  import MappingControls from './components/MappingControls.svelte';
  import KpiStrip from './components/KpiStrip.svelte';
  import RevenueCharts from './components/RevenueCharts.svelte';
  import DataTables from './components/DataTables.svelte';
  import { MessageSquare } from 'lucide-svelte';

  let theme = $state<ThemeMode>('light');
  let loadState = $state<LoadState>({ status: 'empty' });
  let currentFile = $state<File | null>(null);
  let table = $state<RawTable | null>(null);
  let reportTitle = $state('Rekap Penjualan');

  let mapping = $state<ColumnMapping>({
    date: null,
    product: null,
    total: null,
    qty: null,
    unitPrice: null,
    category: null,
    status: null
  });

  let options = $state<CleaningOptions>({
    removeDuplicates: true,
    normalizeLabels: true,
    skipBlankAndSummary: true,
    excludeCancelled: true
  });

  const report = $derived(table ? buildRecapReport(table, mapping, options) : null);

  function toggleTheme() {
    const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    theme = next;
    if (next === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('ihkaru-theme', next);
    } catch {
      // ignore storage failure
    }
  }

  async function handleFileSelected(file: File, sheetName?: string) {
    currentFile = file;
    loadState = { status: 'loading', fileName: file.name };
    try {
      const loaded = await loadSpreadsheetFile(file, sheetName);
      table = loaded;
      mapping = detectColumns(loaded.headers);
      const baseTitle = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
      reportTitle = baseTitle ? `Rekap: ${baseTitle}` : 'Rekap Penjualan';
      loadState = { status: 'ready' };
    } catch (err) {
      table = null;
      loadState = {
        status: 'error',
        fileName: file.name,
        message: err instanceof Error ? err.message : 'File gagal diproses.'
      };
    }
  }

  function handleLoadSample(kind: 'kopi' | 'toko') {
    currentFile = null;
    const sample = kind === 'kopi' ? createKedaiKopiSample() : createTokoOnlineSample();
    table = sample;
    mapping = detectColumns(sample.headers);
    reportTitle = kind === 'kopi' ? 'Rekap Kedai Kopi Senja' : 'Rekap Toko Kain & Craft';
    loadState = { status: 'ready' };
  }

  function resetToEmpty() {
    currentFile = null;
    table = null;
    loadState = { status: 'empty' };
  }

  onMount(() => {
    theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    const params = new URLSearchParams(window.location.search);
    const sampleParam = params.get('sample');
    if (sampleParam === 'kopi' || sampleParam === 'toko') {
      handleLoadSample(sampleParam);
    }
  });
</script>

<div class="min-h-screen flex flex-col justify-between bg-[#f4f0e8] text-[#161513] dark:bg-[#121110] dark:text-[#f4f0e8]">
  <ToolHeader {theme} onToggleTheme={toggleTheme} />

  <main class="flex-grow">
    {#if loadState.status === 'empty'}
      <UploadZone onFileSelected={(f) => handleFileSelected(f)} onLoadSample={handleLoadSample} />
    {:else if loadState.status === 'loading'}
      <section class="py-16">
        <div class="mx-auto max-w-2xl px-4 sm:px-6 text-center space-y-3">
          <div class="font-mono text-xs text-[#9a3412] dark:text-[#d97757]">Memproses Lokal...</div>
          <h1 class="font-display text-2xl font-medium">
            Membaca dan merapikan {loadState.fileName}
          </h1>
          <p class="text-sm text-[#524d46] dark:text-[#a8a29e]">
            Seluruh proses berjalan di browser Anda tanpa mengirim data keluar.
          </p>
        </div>
      </section>
    {:else if loadState.status === 'error'}
      <section class="py-16">
        <div class="mx-auto max-w-2xl px-4 sm:px-6 space-y-5 border-l-2 border-[#9a3412] dark:border-[#d97757] pl-5">
          <div class="font-mono text-xs text-[#9a3412] dark:text-[#d97757]">Gagal Membaca File</div>
          <h1 class="font-display text-2xl font-medium text-[#161513] dark:text-[#f4f0e8]">
            {loadState.fileName ? `Tidak dapat memproses ${loadState.fileName}` : 'File tidak valid'}
          </h1>
          <p class="text-sm text-[#524d46] dark:text-[#a8a29e] font-reading">{loadState.message}</p>
          <div class="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onclick={resetToEmpty}
              class="rounded-md bg-[#1b4332] px-4 py-2.5 text-sm font-semibold text-white dark:bg-[#d97757] dark:text-[#121110] min-h-[44px]"
            >
              Pilih File Lain
            </button>
            <button
              type="button"
              onclick={() => handleLoadSample('kopi')}
              class="rounded-md border border-[#c7bfb0] bg-[#faf8f3] px-4 py-2.5 text-sm font-medium text-[#161513] dark:border-[#332f2a] dark:bg-[#1a1816] dark:text-[#f4f0e8] min-h-[44px]"
            >
              Coba Data Contoh
            </button>
          </div>
        </div>
      </section>
    {:else if loadState.status === 'ready' && table && report}
      <section class="py-8 sm:py-10">
        <div class="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
          <ExportBar
            {report}
            {reportTitle}
            sourceFileName={table.fileName}
            onResetFile={resetToEmpty}
          />

          <MappingControls
            {table}
            {report}
            {reportTitle}
            {mapping}
            {options}
            onTitleChange={(t) => (reportTitle = t)}
            onMappingChange={(m) => (mapping = m)}
            onOptionsChange={(o) => (options = o)}
            onSheetChange={(sheet) => {
              if (currentFile) handleFileSelected(currentFile, sheet);
            }}
          />

          <KpiStrip {report} {reportTitle} />

          <RevenueCharts {report} />

          <DataTables {report} />
        </div>
      </section>
    {/if}
  </main>

  <!-- Calm Soft-Sell Footer -->
  <footer class="border-t border-[#d6cfc2] bg-[#ebe5da]/60 py-8 dark:border-[#2e2a26] dark:bg-[#121110]">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div class="space-y-1">
        <div class="text-sm font-semibold text-[#161513] dark:text-[#f4f0e8]">
          Butuh versi otomatis yang langsung terhubung ke Google Sheet atau kirim laporan rutin ke WhatsApp?
        </div>
        <p class="text-xs text-[#524d46] dark:text-[#a8a29e]">
          Dibangun oleh <a href="/" class="underline underline-offset-2 hover:text-[#1b4332] dark:hover:text-[#d97757]">Ihza Karunia (ihkaru)</a>. Data di tool ini 100% tetap di perangkat Anda.
        </p>
      </div>

      <a
        href="https://wa.me/6289625345646?text=Halo%20Ihza%2C%20saya%20habis%20coba%20tool%20Rekap%20Cepat%20dan%20tertarik%20otomasi%20laporan%20untuk%20bisnis%20saya."
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-2 rounded-md bg-[#1b4332] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#143326] dark:bg-[#d97757] dark:text-[#121110] shrink-0 min-h-[44px]"
      >
        <MessageSquare class="h-3.5 w-3.5" aria-hidden="true" />
        <span>Diskusi Otomasi di WhatsApp</span>
      </a>
    </div>
  </footer>
</div>

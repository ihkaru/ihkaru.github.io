<script lang="ts">
  import type { CleaningOptions, ColumnMapping, RawTable, RecapReport } from '../types';
  import { SlidersHorizontal, ChevronDown } from 'lucide-svelte';

  interface Props {
    table: RawTable;
    report: RecapReport;
    reportTitle: string;
    mapping: ColumnMapping;
    options: CleaningOptions;
    onTitleChange: (title: string) => void;
    onMappingChange: (next: ColumnMapping) => void;
    onOptionsChange: (next: CleaningOptions) => void;
    onSheetChange: (sheetName: string) => void;
  }

  let {
    table,
    report,
    reportTitle,
    mapping,
    options,
    onTitleChange,
    onMappingChange,
    onOptionsChange,
    onSheetChange
  }: Props = $props();

  let expanded = $state(false);

  const columnFields: { key: keyof ColumnMapping; label: string }[] = [
    { key: 'date', label: 'Tanggal' },
    { key: 'product', label: 'Produk / Item' },
    { key: 'total', label: 'Total Omzet' },
    { key: 'qty', label: 'Qty / Jumlah' },
    { key: 'unitPrice', label: 'Harga Satuan' },
    { key: 'category', label: 'Kategori / Channel' },
    { key: 'status', label: 'Status' }
  ];

  function updateCol(key: keyof ColumnMapping, rawVal: string) {
    const val = rawVal === '' ? null : Number(rawVal);
    onMappingChange({ ...mapping, [key]: val });
  }
</script>

<div class="rounded-md border border-[#d6cfc2] bg-[#faf8f3] dark:border-[#2e2a26] dark:bg-[#1a1816]">
  <div class="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
    <div class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e] flex flex-wrap items-center gap-x-2 gap-y-1">
      <span class="font-semibold text-[#161513] dark:text-[#f4f0e8]">{table.fileName}</span>
      <span>|</span>
      <span>{report.rawRowCount} baris dibaca</span>
      <span>|</span>
      <span class="text-[#9a3412] dark:text-[#d97757]">{report.duplicateCount} duplikat dihapus</span>
      <span>|</span>
      <span class="text-[#1b4332] dark:text-[#e69a7e] font-semibold">{report.totalTransactions} transaksi bersih</span>
    </div>

    <button
      type="button"
      aria-expanded={expanded}
      onclick={() => (expanded = !expanded)}
      class="inline-flex items-center gap-1.5 rounded-sm border border-[#c7bfb0] bg-[#f4f0e8] px-3 py-1.5 font-mono text-xs font-medium text-[#161513] hover:border-[#1b4332] dark:border-[#332f2a] dark:bg-[#121110] dark:text-[#f4f0e8] min-h-[38px]"
    >
      <SlidersHorizontal class="h-3.5 w-3.5" aria-hidden="true" />
      <span>Atur Kolom &amp; Filter</span>
      <ChevronDown class={`h-3.5 w-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`} aria-hidden="true" />
    </button>
  </div>

  {#if expanded}
    <div class="border-t border-[#d6cfc2] dark:border-[#2e2a26] p-4 sm:p-5 space-y-5">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="space-y-1.5">
          <label for="rekap-title-input" class="block font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">
            Judul Laporan PDF &amp; Ringkasan WA
          </label>
          <input
            id="rekap-title-input"
            type="text"
            value={reportTitle}
            oninput={(e) => onTitleChange((e.currentTarget as HTMLInputElement).value)}
            class="w-full rounded-sm border border-[#c7bfb0] bg-[#f4f0e8] px-3 py-2 text-sm text-[#161513] dark:border-[#332f2a] dark:bg-[#121110] dark:text-[#f4f0e8] min-h-[44px]"
          />
        </div>

        {#if table.sheetNames.length > 1}
          <div class="space-y-1.5">
            <label for="rekap-sheet-select" class="block font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">
              Pilih Sheet Workbook
            </label>
            <select
              id="rekap-sheet-select"
              value={table.sheetName}
              onchange={(e) => onSheetChange((e.currentTarget as HTMLSelectElement).value)}
              class="w-full rounded-sm border border-[#c7bfb0] bg-[#f4f0e8] px-3 py-2 text-sm text-[#161513] dark:border-[#332f2a] dark:bg-[#121110] dark:text-[#f4f0e8] min-h-[44px]"
            >
              {#each table.sheetNames as sName}
                <option value={sName}>{sName}</option>
              {/each}
            </select>
          </div>
        {/if}
      </div>

      <!-- Column Mapping -->
      <div class="space-y-2">
        <div class="font-mono text-xs font-medium text-[#524d46] dark:text-[#a8a29e]">
          Pemetaan Kolom (otomatis terdeteksi, ubah jika perlu)
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {#each columnFields as field}
            <div class="space-y-1">
              <label for={`col-${field.key}`} class="block text-xs font-medium text-[#161513] dark:text-[#f4f0e8]">
                {field.label}
              </label>
              <select
                id={`col-${field.key}`}
                value={mapping[field.key] === null ? '' : String(mapping[field.key])}
                onchange={(e) => updateCol(field.key, (e.currentTarget as HTMLSelectElement).value)}
                class="w-full rounded-sm border border-[#c7bfb0] bg-[#f4f0e8] px-2 py-1.5 text-xs text-[#161513] dark:border-[#332f2a] dark:bg-[#121110] dark:text-[#f4f0e8] min-h-[40px]"
              >
                <option value="">(Tidak ada)</option>
                {#each table.headers as header, idx}
                  <option value={String(idx)}>{header}</option>
                {/each}
              </select>
            </div>
          {/each}
        </div>
      </div>

      <!-- Cleaning Toggles -->
      <div class="flex flex-wrap gap-x-6 gap-y-2 pt-2 border-t border-[#e2dcd0] dark:border-[#26231f] text-xs sm:text-sm text-[#161513] dark:text-[#f4f0e8]">
        <label class="inline-flex items-center gap-2 min-h-[36px] cursor-pointer">
          <input
            type="checkbox"
            checked={options.removeDuplicates}
            onchange={(e) =>
              onOptionsChange({ ...options, removeDuplicates: (e.currentTarget as HTMLInputElement).checked })}
            class="h-4 w-4 accent-[#1b4332] dark:accent-[#d97757]"
          />
          <span>Hapus baris duplikat identik</span>
        </label>

        <label class="inline-flex items-center gap-2 min-h-[36px] cursor-pointer">
          <input
            type="checkbox"
            checked={options.normalizeLabels}
            onchange={(e) =>
              onOptionsChange({ ...options, normalizeLabels: (e.currentTarget as HTMLInputElement).checked })}
            class="h-4 w-4 accent-[#1b4332] dark:accent-[#d97757]"
          />
          <span>Rapikan huruf besar/kecil &amp; spasi nama produk</span>
        </label>

        <label class="inline-flex items-center gap-2 min-h-[36px] cursor-pointer">
          <input
            type="checkbox"
            checked={options.skipBlankAndSummary}
            onchange={(e) =>
              onOptionsChange({ ...options, skipBlankAndSummary: (e.currentTarget as HTMLInputElement).checked })}
            class="h-4 w-4 accent-[#1b4332] dark:accent-[#d97757]"
          />
          <span>Abaikan baris kosong &amp; baris TOTAL</span>
        </label>

        {#if mapping.status !== null}
          <label class="inline-flex items-center gap-2 min-h-[36px] cursor-pointer">
            <input
              type="checkbox"
              checked={options.excludeCancelled}
              onchange={(e) =>
                onOptionsChange({ ...options, excludeCancelled: (e.currentTarget as HTMLInputElement).checked })}
              class="h-4 w-4 accent-[#1b4332] dark:accent-[#d97757]"
            />
            <span>Keluarkan status Batal / Refund</span>
          </label>
        {/if}
      </div>
    </div>
  {/if}
</div>

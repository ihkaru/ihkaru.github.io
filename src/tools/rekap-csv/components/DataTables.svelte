<script lang="ts">
  import type { RecapReport } from '../types';
  import { formatIdr } from '../lib/parsers';

  interface Props {
    report: RecapReport;
  }

  let { report }: Props = $props();

  let activeTab = $state<'products' | 'rows' | 'dropped'>('products');
  let searchQuery = $state('');
  let rowsLimit = $state(50);

  const filteredProducts = $derived(
    searchQuery.trim() === ''
      ? report.products
      : report.products.filter((p) => p.name.toLowerCase().includes(searchQuery.trim().toLowerCase()))
  );

  const visibleRows = $derived(report.cleanRows.slice(0, rowsLimit));

  const reasonLabel: Record<string, string> = {
    blank: 'Baris kosong',
    summary: 'Baris TOTAL/ringkasan',
    duplicate: 'Duplikat identik',
    cancelled: 'Status batal/refund',
    'invalid-amount': 'Nominal tidak valid'
  };
</script>

<div class="rounded-md border border-[#d6cfc2] bg-[#faf8f3] dark:border-[#2e2a26] dark:bg-[#1a1816] overflow-hidden">
  <!-- Tabs Header -->
  <div class="flex flex-wrap items-center justify-between gap-3 border-b border-[#d6cfc2] px-4 py-3 dark:border-[#2e2a26]">
    <div class="flex flex-wrap gap-1.5" role="tablist" aria-label="Tabel rincian rekap">
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'products'}
        onclick={() => (activeTab = 'products')}
        class={`rounded-sm px-3 py-1.5 font-mono text-xs font-medium min-h-[38px] transition-colors ${
          activeTab === 'products'
            ? 'bg-[#1b4332] text-white dark:bg-[#d97757] dark:text-[#121110]'
            : 'border border-[#c7bfb0] bg-[#f4f0e8] text-[#524d46] dark:border-[#332f2a] dark:bg-[#121110] dark:text-[#a8a29e]'
        }`}
      >
        Rekap Produk ({report.products.length})
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'rows'}
        onclick={() => (activeTab = 'rows')}
        class={`rounded-sm px-3 py-1.5 font-mono text-xs font-medium min-h-[38px] transition-colors ${
          activeTab === 'rows'
            ? 'bg-[#1b4332] text-white dark:bg-[#d97757] dark:text-[#121110]'
            : 'border border-[#c7bfb0] bg-[#f4f0e8] text-[#524d46] dark:border-[#332f2a] dark:bg-[#121110] dark:text-[#a8a29e]'
        }`}
      >
        Data Bersih ({report.cleanRows.length})
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'dropped'}
        onclick={() => (activeTab = 'dropped')}
        class={`rounded-sm px-3 py-1.5 font-mono text-xs font-medium min-h-[38px] transition-colors ${
          activeTab === 'dropped'
            ? 'bg-[#9a3412] text-white dark:bg-[#d97757] dark:text-[#121110]'
            : 'border border-[#c7bfb0] bg-[#f4f0e8] text-[#524d46] dark:border-[#332f2a] dark:bg-[#121110] dark:text-[#a8a29e]'
        }`}
      >
        Diabaikan ({report.droppedRows.length})
      </button>
    </div>

    {#if activeTab === 'products'}
      <div class="w-full sm:w-60">
        <label for="rekap-product-search" class="sr-only">Cari nama produk</label>
        <input
          id="rekap-product-search"
          type="search"
          placeholder="Cari nama produk..."
          bind:value={searchQuery}
          class="w-full rounded-sm border border-[#c7bfb0] bg-[#f4f0e8] px-3 py-1.5 text-xs text-[#161513] placeholder:text-[#78716c] dark:border-[#332f2a] dark:bg-[#121110] dark:text-[#f4f0e8] min-h-[38px]"
        />
      </div>
    {/if}
  </div>

  <!-- Tab Panels -->
  <div class="overflow-x-auto">
    {#if activeTab === 'products'}
      {#if filteredProducts.length === 0}
        <div class="p-8 text-center text-xs text-[#524d46] dark:text-[#a8a29e]">
          Tidak ada produk yang cocok dengan pencarian Anda.
        </div>
      {:else}
        <table class="w-full text-left text-xs sm:text-sm">
          <thead class="border-b border-[#d6cfc2] bg-[#f4f0e8]/80 font-mono text-[11px] text-[#524d46] dark:border-[#2e2a26] dark:bg-[#121110] dark:text-[#a8a29e]">
            <tr>
              <th class="px-4 py-2.5">Produk</th>
              <th class="px-4 py-2.5 text-right">Trx</th>
              <th class="px-4 py-2.5 text-right">Unit</th>
              <th class="px-4 py-2.5 text-right">Total Omzet</th>
              <th class="px-4 py-2.5 text-right">Porsi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#e2dcd0] dark:divide-[#26231f]">
            {#each filteredProducts as prod (prod.name)}
              <tr>
                <td class="px-4 py-2.5 font-medium text-[#161513] dark:text-[#f4f0e8]">{prod.name}</td>
                <td class="px-4 py-2.5 text-right font-mono text-[#524d46] dark:text-[#a8a29e]">{prod.transactions}</td>
                <td class="px-4 py-2.5 text-right font-mono text-[#524d46] dark:text-[#a8a29e]">{prod.units}</td>
                <td class="px-4 py-2.5 text-right font-mono font-semibold text-[#161513] dark:text-[#f4f0e8]">
                  {formatIdr(prod.revenue)}
                </td>
                <td class="px-4 py-2.5 text-right font-mono text-[#9a3412] dark:text-[#d97757]">
                  {prod.sharePct.toFixed(1)}%
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      {/if}
    {:else if activeTab === 'rows'}
      <table class="w-full text-left text-xs sm:text-sm">
        <thead class="border-b border-[#d6cfc2] bg-[#f4f0e8]/80 font-mono text-[11px] text-[#524d46] dark:border-[#2e2a26] dark:bg-[#121110] dark:text-[#a8a29e]">
          <tr>
            <th class="px-4 py-2.5">Baris</th>
            <th class="px-4 py-2.5">Tanggal</th>
            <th class="px-4 py-2.5">Produk</th>
            <th class="px-4 py-2.5">Kategori</th>
            <th class="px-4 py-2.5 text-right">Qty</th>
            <th class="px-4 py-2.5 text-right">Total</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[#e2dcd0] dark:divide-[#26231f]">
          {#each visibleRows as row (row.rowNumber)}
            <tr>
              <td class="px-4 py-2 font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">{row.rowNumber}</td>
              <td class="px-4 py-2 font-mono text-xs text-[#524d46] dark:text-[#a8a29e] whitespace-nowrap">{row.dateLabel}</td>
              <td class="px-4 py-2 font-medium text-[#161513] dark:text-[#f4f0e8]">{row.product}</td>
              <td class="px-4 py-2 text-[#524d46] dark:text-[#a8a29e]">{row.category || '-'}</td>
              <td class="px-4 py-2 text-right font-mono text-[#524d46] dark:text-[#a8a29e]">{row.qty}</td>
              <td class="px-4 py-2 text-right font-mono font-semibold text-[#161513] dark:text-[#f4f0e8] whitespace-nowrap">
                {formatIdr(row.amount)}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>

      {#if report.cleanRows.length > rowsLimit}
        <div class="border-t border-[#d6cfc2] dark:border-[#2e2a26] p-3 text-center">
          <button
            type="button"
            onclick={() => (rowsLimit += 50)}
            class="inline-flex items-center rounded-sm border border-[#c7bfb0] bg-[#f4f0e8] px-4 py-2 font-mono text-xs font-medium text-[#161513] dark:border-[#332f2a] dark:bg-[#121110] dark:text-[#f4f0e8] min-h-[40px]"
          >
            Tampilkan 50 baris berikutnya ({report.cleanRows.length - rowsLimit} tersisa)
          </button>
        </div>
      {/if}
    {:else}
      {#if report.droppedRows.length === 0}
        <div class="p-8 text-center text-xs text-[#524d46] dark:text-[#a8a29e]">
          Tidak ada baris yang dihapus atau diabaikan. Seluruh baris sudah bersih.
        </div>
      {:else}
        <table class="w-full text-left text-xs sm:text-sm">
          <thead class="border-b border-[#d6cfc2] bg-[#f4f0e8]/80 font-mono text-[11px] text-[#524d46] dark:border-[#2e2a26] dark:bg-[#121110] dark:text-[#a8a29e]">
            <tr>
              <th class="px-4 py-2.5">Baris Asli</th>
              <th class="px-4 py-2.5">Alasan</th>
              <th class="px-4 py-2.5">Cuplikan Isi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#e2dcd0] dark:divide-[#26231f]">
            {#each report.droppedRows as drop (drop.rowNumber)}
              <tr>
                <td class="px-4 py-2 font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">#{drop.rowNumber}</td>
                <td class="px-4 py-2 font-mono text-xs text-[#9a3412] dark:text-[#d97757]">
                  {reasonLabel[drop.reason] ?? drop.reason}
                </td>
                <td class="px-4 py-2 text-xs text-[#524d46] dark:text-[#a8a29e] break-words [overflow-wrap:anywhere]">
                  {drop.preview}
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      {/if}
    {/if}
  </div>
</div>

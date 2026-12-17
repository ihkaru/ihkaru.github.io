<script lang="ts">
  import type { RecapReport } from '../types';
  import { formatIdr } from '../lib/parsers';

  interface Props {
    report: RecapReport;
  }

  let { report }: Props = $props();

  let selectedKey = $state<string | null>(null);

  const activePeriod = $derived(
    report.periods.find((p) => p.key === selectedKey) ?? report.peakPeriod ?? null
  );

  const maxPeriodRevenue = $derived(
    report.periods.reduce((max, p) => (p.revenue > max ? p.revenue : max), 0) || 1
  );

  const topProducts = $derived(report.products.slice(0, 8));
  const maxProductRevenue = $derived(topProducts[0]?.revenue || 1);
</script>

<div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
  <!-- Chart 1: Question-Titled Revenue by Period (Pure Responsive SVG) -->
  <div class="lg:col-span-6 rounded-md border border-[#d6cfc2] bg-[#faf8f3] p-5 space-y-4 dark:border-[#2e2a26] dark:bg-[#1a1816]">
    <div class="space-y-1">
      <div class="font-mono text-[11px] text-[#9a3412] dark:text-[#d97757]">
        {report.granularity === 'day' ? 'Tren Harian' : 'Tren Bulanan'}
      </div>
      <h2 class="font-display text-xl font-medium text-[#161513] dark:text-[#f4f0e8]">
        Kapan omzet paling tinggi?
      </h2>
    </div>

    {#if report.periods.length === 0}
      <div class="py-10 text-center text-xs text-[#524d46] dark:text-[#a8a29e] border-t border-[#e2dcd0] dark:border-[#26231f]">
        Kolom tanggal tidak terdeteksi atau format tanggal belum terbaca. Anda dapat mengatur pemetaan kolom di atas.
      </div>
    {:else}
      {#if activePeriod}
        <div class="flex flex-wrap items-baseline justify-between gap-2 rounded-sm border border-[#e2dcd0] bg-[#f4f0e8] px-3 py-2 text-xs dark:border-[#26231f] dark:bg-[#121110]">
          <span class="font-mono font-semibold text-[#161513] dark:text-[#f4f0e8]">
            {activePeriod.label}
            {#if report.peakPeriod && activePeriod.key === report.peakPeriod.key}
              <span class="ml-1.5 text-[#9a3412] dark:text-[#d97757]">(Puncak)</span>
            {/if}
          </span>
          <span class="font-mono text-[#524d46] dark:text-[#a8a29e]">
            {formatIdr(activePeriod.revenue)} ({activePeriod.transactions} transaksi)
          </span>
        </div>
      {/if}

      <div class="overflow-x-auto pb-1">
        <svg
          viewBox={`0 0 ${Math.max(360, report.periods.length * 28)} 190`}
          class="w-full h-44 select-none"
          role="img"
          aria-label="Grafik omzet per periode"
        >
          {#each report.periods as p, idx}
            {@const totalW = Math.max(360, report.periods.length * 28)}
            {@const slotW = totalW / report.periods.length}
            {@const barW = Math.max(10, Math.min(24, slotW * 0.65))}
            {@const x = idx * slotW + (slotW - barW) / 2}
            {@const barH = Math.max(4, Math.round((p.revenue / maxPeriodRevenue) * 135))}
            {@const y = 150 - barH}
            {@const isSelected = activePeriod?.key === p.key}

            <g
              role="button"
              tabindex="0"
              aria-label={`${p.label}: ${formatIdr(p.revenue)}`}
              onclick={() => (selectedKey = p.key)}
              onkeydown={(e) => (e.key === 'Enter' || e.key === ' ') && (selectedKey = p.key)}
              class="cursor-pointer focus:outline-none"
            >
              <rect
                {x}
                {y}
                width={barW}
                height={barH}
                rx="2"
                class={isSelected
                  ? 'fill-[#9a3412] dark:fill-[#d97757]'
                  : 'fill-[#1b4332]/80 hover:fill-[#1b4332] dark:fill-[#a8a29e]/60 dark:hover:fill-[#d97757]'}
              />
              {#if report.periods.length <= 16 || idx % 2 === 0 || isSelected}
                <text
                  x={x + barW / 2}
                  y="172"
                  text-anchor="middle"
                  class="fill-[#524d46] dark:fill-[#a8a29e] text-[9px] font-mono"
                >
                  {p.label.split(' ')[0]}
                </text>
              {/if}
            </g>
          {/each}
        </svg>
      </div>
    {/if}
  </div>

  <!-- Chart 2: Top Products Ranked Horizontal Bars -->
  <div class="lg:col-span-6 rounded-md border border-[#d6cfc2] bg-[#faf8f3] p-5 space-y-4 dark:border-[#2e2a26] dark:bg-[#1a1816]">
    <div class="space-y-1">
      <div class="font-mono text-[11px] text-[#9a3412] dark:text-[#d97757]">
        Peringkat Produk (Top {topProducts.length})
      </div>
      <h2 class="font-display text-xl font-medium text-[#161513] dark:text-[#f4f0e8]">
        Produk mana yang paling banyak menghasilkan?
      </h2>
    </div>

    {#if topProducts.length === 0}
      <div class="py-10 text-center text-xs text-[#524d46] dark:text-[#a8a29e]">
        Belum ada produk valid yang dapat dihitung.
      </div>
    {:else}
      <div class="space-y-3">
        {#each topProducts as prod, idx (prod.name)}
          {@const widthPct = Math.max(4, Math.round((prod.revenue / maxProductRevenue) * 100))}
          <div class="space-y-1">
            <div class="flex items-baseline justify-between gap-2 text-xs">
              <span class="font-medium text-[#161513] dark:text-[#f4f0e8] truncate">
                {idx + 1}. {prod.name}
              </span>
              <span class="font-mono text-[#524d46] dark:text-[#a8a29e] shrink-0">
                {formatIdr(prod.revenue)} ({prod.sharePct.toFixed(1)}%)
              </span>
            </div>
            <div class="h-2 w-full rounded-sm bg-[#ebe5da] dark:bg-[#121110] overflow-hidden">
              <div
                class={`h-full rounded-sm ${
                  idx === 0 ? 'bg-[#9a3412] dark:bg-[#d97757]' : 'bg-[#1b4332] dark:bg-[#a8a29e]'
                }`}
                style={`width: ${widthPct}%`}
              ></div>
            </div>
          </div>
        {/each}
      </div>
    {/if}
  </div>
</div>

<!-- Optional Category / Channel Breakdown -->
{#if report.categories.length > 0}
  <div class="rounded-md border border-[#d6cfc2] bg-[#faf8f3] p-5 space-y-3 dark:border-[#2e2a26] dark:bg-[#1a1816]">
    <div class="flex flex-wrap items-baseline justify-between gap-2">
      <h2 class="font-display text-xl font-medium text-[#161513] dark:text-[#f4f0e8]">
        Kontribusi per Kategori / Channel
      </h2>
      <span class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">
        {report.categories.length} kategori aktif
      </span>
    </div>

    <div class="divide-y divide-[#e2dcd0] border-t border-[#e2dcd0] dark:divide-[#26231f] dark:border-[#26231f]">
      {#each report.categories as cat (cat.name)}
        <div class="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <div class="font-medium text-[#161513] dark:text-[#f4f0e8]">{cat.name}</div>
          <div class="font-mono text-[#524d46] dark:text-[#a8a29e] flex items-center gap-4">
            <span>{cat.transactions} trx ({cat.units} unit)</span>
            <span class="font-semibold text-[#161513] dark:text-[#f4f0e8]">{formatIdr(cat.revenue)}</span>
            <span class="text-[#9a3412] dark:text-[#d97757] w-12 text-right">{cat.sharePct.toFixed(1)}%</span>
          </div>
        </div>
      {/each}
    </div>
  </div>
{/if}

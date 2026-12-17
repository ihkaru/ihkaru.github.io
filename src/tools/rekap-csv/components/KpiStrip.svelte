<script lang="ts">
  import type { RecapReport } from '../types';
  import { formatIdr } from '../lib/parsers';

  interface Props {
    report: RecapReport;
    reportTitle: string;
  }

  let { report, reportTitle }: Props = $props();
</script>

<div class="border-y border-[#d6cfc2] dark:border-[#2e2a26] py-6">
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
    <!-- Left: Dominant Total Omzet -->
    <div class="lg:col-span-5 space-y-1.5">
      <div class="font-mono text-xs text-[#9a3412] dark:text-[#d97757]">
        {reportTitle}
        {#if report.dateRange}
          <span class="text-[#524d46] dark:text-[#a8a29e]">
            | {report.dateRange.start} - {report.dateRange.end}
          </span>
        {/if}
      </div>
      <div class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">Total Omzet Bersih</div>
      <div class="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#161513] dark:text-[#f4f0e8]">
        {formatIdr(report.totalRevenue)}
      </div>
    </div>

    <!-- Right: 3 Ruled Secondary Metrics -->
    <div class="lg:col-span-7 grid grid-cols-3 border-t lg:border-t-0 lg:border-l border-[#d6cfc2] dark:border-[#2e2a26] pt-4 lg:pt-0 lg:pl-6 gap-3 sm:gap-4">
      <div class="space-y-1 min-w-0">
        <div class="font-mono text-[11px] text-[#524d46] dark:text-[#a8a29e]">Transaksi</div>
        <div class="font-mono text-xl sm:text-2xl font-semibold text-[#161513] dark:text-[#f4f0e8]">
          {report.totalTransactions}
        </div>
      </div>

      <div class="space-y-1 min-w-0">
        <div class="font-mono text-[11px] text-[#524d46] dark:text-[#a8a29e]">Rata-rata</div>
        <div class="font-mono text-base sm:text-xl font-semibold text-[#161513] dark:text-[#f4f0e8] truncate">
          {formatIdr(report.averageOrderValue)}
        </div>
      </div>

      <div class="space-y-1 min-w-0">
        <div class="font-mono text-[11px] text-[#524d46] dark:text-[#a8a29e]">Total Unit</div>
        <div class="font-mono text-xl sm:text-2xl font-semibold text-[#161513] dark:text-[#f4f0e8]">
          {report.totalUnits}
        </div>
      </div>
    </div>
  </div>
</div>

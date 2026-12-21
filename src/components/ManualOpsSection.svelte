<script lang="ts">
  import type { Locale } from '../types/portfolio';

  interface Props {
    locale: Locale;
  }

  let { locale }: Props = $props();

  const pains = [
    {
      label: { id: 'Chat & Pesanan', en: 'Chat & Orders' },
      detail: {
        id: 'Pesanan masuk lewat WhatsApp lalu disalin ulang satu per satu ke Excel setiap hari.',
        en: 'Orders arrive on WhatsApp and get copied manually into spreadsheets every single day.'
      }
    },
    {
      label: { id: 'Jadwal & Booking', en: 'Scheduling' },
      detail: {
        id: 'Slot pelanggan masih dicatat di chat sehingga mudah bentrok saat admin berganti shift.',
        en: 'Client bookings live inside chat threads, causing double-booked slots during busy hours.'
      }
    },
    {
      label: { id: 'Data & Laporan', en: 'Reporting' },
      detail: {
        id: 'Rekap Excel/CSV akhir minggu selalu makan waktu berjam-jam dan rawan baris dobel.',
        en: 'Weekly CSV and Excel rollups take hours to clean and remain prone to duplicate entries.'
      }
    },
    {
      label: { id: 'Operasional Tim', en: 'Operations' },
      detail: {
        id: 'Pendataan cabang atau stok belum sinkron saat dikerjakan lebih dari satu orang.',
        en: 'Field checklists or stock counts drift out of sync as soon as two staff update them.'
      }
    }
  ];
</script>

<section data-rv-section class="py-10 sm:py-14 border-b border-[#d6cfc2] dark:border-[#2e2a26]">
  <div class="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
    <div class="max-w-2xl space-y-2">
      <div class="font-mono text-xs text-[#9a3412] dark:text-[#d97757] font-medium">
        00 / {locale === 'id' ? 'Masalah yang masih manual' : 'What is still manual'}
      </div>
      <h2 class="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#161513] dark:text-[#f4f0e8]">
        {locale === 'id'
          ? 'Bagian mana yang paling banyak menyita waktu tim Anda?'
          : 'Which bottleneck still eats your team hours every week?'}
      </h2>
    </div>

    <div class="divide-y divide-[#d6cfc2] border-y border-[#d6cfc2] dark:divide-[#2e2a26] dark:border-[#2e2a26]">
      {#each pains as item}
        <div
          data-rv-frame
          class="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-4 items-baseline"
        >
          <div class="md:col-span-3 font-mono text-xs font-medium text-[#9a3412] dark:text-[#d97757]">
            {item.label[locale]}
          </div>
          <p class="md:col-span-9 text-sm sm:text-base text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed">
            {item.detail[locale]}
          </p>
        </div>
      {/each}
    </div>
  </div>
</section>

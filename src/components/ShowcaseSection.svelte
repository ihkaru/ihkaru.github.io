<script lang="ts">
  import type { Locale, ProjectItem } from '../types/portfolio';
  import type { LiveDemoTarget } from './LiveDemoModal.svelte';
  import { projects } from '../data/projects';
  import AppVisualPreview from './AppVisualPreview.svelte';
  import Badge from '../lib/components/ui/badge.svelte';
  import { ArrowUpRight, Play } from 'lucide-svelte';

  interface Props {
    locale: Locale;
    onOpenModal: (project: ProjectItem) => void;
    onOpenLiveDemo: (demo: LiveDemoTarget) => void;
  }

  let { locale, onOpenModal, onOpenLiveDemo }: Props = $props();

  const liveProjects = projects.filter((p) => p.status === 'live');

  const demoCatalog: Array<LiveDemoTarget & { subtitle: { id: string; en: string } }> = [
    {
      title: 'BookingKu (Klinik)',
      vertical: 'Klinik / Kesehatan',
      url: '/tools/booking-jasa/?preset=klinik',
      subtitle: {
        id: 'Katalog tindakan, slot dokter anti-bentrok, antrean lokal & format WA',
        en: 'Treatment catalog, conflict-free slots, local queue & WA summary'
      }
    },
    {
      title: 'BookingKu (Studio)',
      vertical: 'Barbershop / Jasa',
      url: '/tools/booking-jasa/?preset=studio',
      subtitle: {
        id: 'Booking kursi & paket grooming langsung terformat ke admin WhatsApp',
        en: 'Chair booking & grooming packages formatted straight to WhatsApp'
      }
    },
    {
      title: 'BookingKu (Laundry)',
      vertical: 'Laundry / Antar-Jemput',
      url: '/tools/booking-jasa/?preset=laundry',
      subtitle: {
        id: 'Pilih paket kiloan/satuan, jadwal jemput & antrean status cucian',
        en: 'Weight/item catalog, pickup schedule & local status queue'
      }
    },
    {
      title: 'Rekap Cepat (Kedai Kopi)',
      vertical: 'F&B / Kasir UMKM',
      url: '/tools/rekap-csv/?sample=kopi',
      subtitle: {
        id: 'Olah CSV/Excel kasir, hapus duplikat, grafik omzet & ekspor PDF A4',
        en: 'Clean POS CSV/Excel, dedupe rows, revenue chart & A4 PDF export'
      }
    },
    {
      title: 'Rekap Cepat (Toko Online)',
      vertical: 'E-Commerce / Admin',
      url: '/tools/rekap-csv/?sample=toko',
      subtitle: {
        id: 'Hitung omzet bersih, filter order batal & salin ringkasan WhatsApp',
        en: 'Net revenue rollup, filter cancellations & copy WhatsApp digest'
      }
    },
    {
      title: 'Research Bench',
      vertical: 'Katalog / Analitik',
      url: 'https://ihkaru.github.io/research-bench/',
      subtitle: {
        id: 'Direktori 50 kasus tervalidasi dengan filter instan Rp 0 hosting',
        en: '50-item validated directory with instant browser filtering at $0 host'
      }
    }
  ];
</script>

<section id="karya" data-rv-section class="py-12 sm:py-16 border-b border-[#d6cfc2] dark:border-[#2e2a26]">
  <div class="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
    <!-- Section Heading -->
    <div class="max-w-2xl space-y-2.5">
      <div class="font-mono text-xs text-[#9a3412] dark:text-[#d97757] font-medium">
        02 / {locale === 'id' ? 'Karya aktif & perpustakaan demo' : 'Live work & demo library'}
      </div>
      <h2 class="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#161513] dark:text-[#f4f0e8]">
        {locale === 'id'
          ? 'Ketuk baris mana saja untuk mencoba demo langsung'
          : 'Tap any row to open the live demo right here'}
      </h2>
      <p class="text-sm sm:text-base text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed">
        {locale === 'id'
          ? 'Satu arsitektur inti yang sudah dibungkus ke berbagai skenario usaha nyata. Semua berjalan 100% di browser tanpa biaya server bulanan.'
          : 'One reusable core architecture adapted across real business workflows. Every demo runs 100% live in the browser at zero hosting cost.'}
      </p>
    </div>

    <!-- Compact Clickable Vertical Demo Ledger (djava.web.id-inspired zero-leave modal) -->
    <div class="divide-y divide-[#d6cfc2] border-y border-[#d6cfc2] dark:divide-[#2e2a26] dark:border-[#2e2a26]">
      {#each demoCatalog as item (item.title)}
        <button
          data-rv-frame
          type="button"
          onclick={() => onOpenLiveDemo({ title: item.title, vertical: item.vertical, url: item.url })}
          class="w-full py-4 px-2 -mx-2 rounded-sm text-left grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center hover:bg-[#ebe5da]/60 dark:hover:bg-[#1a1816] transition-colors min-h-[44px]"
        >
          <div class="md:col-span-3 font-medium text-sm sm:text-base text-[#161513] dark:text-[#f4f0e8]">
            {item.title}
          </div>
          <div class="md:col-span-2 font-mono text-xs text-[#9a3412] dark:text-[#d97757]">
            {item.vertical}
          </div>
          <div class="md:col-span-5 text-xs sm:text-sm text-[#524d46] dark:text-[#a8a29e] font-reading">
            {item.subtitle[locale]}
          </div>
          <div class="md:col-span-2 flex md:justify-end">
            <span class="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#1b4332] dark:text-[#d97757]">
              <Play class="h-3 w-3" aria-hidden="true" />
              <span>{locale === 'id' ? 'Coba Live' : 'Open Live'}</span>
            </span>
          </div>
        </button>
      {/each}
    </div>

    <!-- Live Flagship Spotlights (Only Ready, Verifiable Work) -->
    <div class="space-y-8 pt-2">
      {#each liveProjects as liveProject (liveProject.id)}
        <div data-rv-frame class="rounded-md border border-[#d6cfc2] bg-[#faf8f3] p-6 sm:p-8 dark:border-[#2e2a26] dark:bg-[#1a1816]">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-6 space-y-4">
              <div class="flex flex-wrap items-center gap-3">
                <div data-rv-frame>
                  <Badge variant="emerald">
                    {locale === 'id' ? 'Live & Bisa Dicoba' : 'Live & Interactive'}
                  </Badge>
                </div>
                <span class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">
                  {liveProject.metrics[0]?.value}
                </span>
              </div>

              <h3 class="font-display text-2xl sm:text-3xl font-medium text-[#161513] dark:text-[#f4f0e8] leading-snug">
                {liveProject.title[locale]}
              </h3>

              <p class="text-sm sm:text-base text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed">
                {liveProject.businessImpact[locale]}
              </p>

              <div class="flex flex-wrap gap-1.5">
                {#each liveProject.techStack as tech}
                  <span class="rounded-sm bg-[#ebe5da]/80 px-2 py-0.5 font-mono text-[11px] text-[#524d46] border border-[#d6cfc2] dark:bg-[#121110] dark:text-[#a8a29e] dark:border-[#2e2a26]">
                    {tech}
                  </span>
                {/each}
              </div>

              <div class="flex flex-wrap items-center gap-3 pt-2">
                {#if liveProject.liveUrl}
                  <button
                    data-rv-frame
                    type="button"
                    onclick={() =>
                      onOpenLiveDemo({
                        title: liveProject.title[locale],
                        vertical: liveProject.category.toUpperCase(),
                        url: liveProject.liveUrl!
                      })}
                    class="inline-flex items-center gap-2 rounded-md bg-[#1b4332] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#143326] dark:bg-[#d97757] dark:text-[#121110] dark:hover:bg-[#e68767] transition-colors min-h-[44px]"
                  >
                    <span>{locale === 'id' ? 'Coba di Halaman Ini' : 'Try Inline'}</span>
                    <Play class="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <a
                    data-rv-frame
                    href={liveProject.liveUrl}
                    target={liveProject.liveUrl.startsWith('https://ihkaru.github.io/tools/') ? undefined : '_blank'}
                    rel={liveProject.liveUrl.startsWith('https://ihkaru.github.io/tools/') ? undefined : 'noopener noreferrer'}
                    class="inline-flex items-center gap-1.5 rounded-md border border-[#c7bfb0] bg-[#f4f0e8] px-4 py-2.5 font-mono text-xs font-medium text-[#161513] hover:border-[#1b4332] dark:border-[#332f2a] dark:bg-[#121110] dark:text-[#f4f0e8] transition-colors min-h-[44px]"
                  >
                    <span>{locale === 'id' ? 'Tab Penuh' : 'Full Tab'}</span>
                    <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                {/if}

                <button
                  data-rv-frame
                  type="button"
                  onclick={() => onOpenModal(liveProject)}
                  class="inline-flex items-center rounded-md border border-[#c7bfb0] bg-[#f4f0e8] px-4 py-2.5 font-mono text-xs font-medium text-[#161513] hover:border-[#1b4332] dark:border-[#332f2a] dark:bg-[#121110] dark:text-[#f4f0e8] transition-colors min-h-[44px]"
                >
                  {locale === 'id' ? 'Ringkasan Teknis' : 'Tech Spec'}
                </button>
              </div>
            </div>

            <div data-rv-frame class="lg:col-span-6">
              <AppVisualPreview project={liveProject} {locale} isModal={false} />
            </div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

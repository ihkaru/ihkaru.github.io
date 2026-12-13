<script lang="ts">
  import type { Locale, ProjectItem } from '../types/portfolio';
  import { projects } from '../data/projects';
  import { MessageSquare, FileSpreadsheet, Globe, Bot, ArrowUpRight, CheckCircle2 } from 'lucide-svelte';

  interface Props {
    locale: Locale;
    onOpenModal: (project: ProjectItem) => void;
  }

  let { locale, onOpenModal }: Props = $props();

  interface ServicePackage {
    id: string;
    title: { id: string; en: string };
    price: { id: string; en: string };
    problem: { id: string; en: string };
    deliverables: { id: string[]; en: string[] };
    proofProjectId: string;
    proofLabel: { id: string; en: string };
    icon: 'web' | 'data' | 'bot';
  }

  const packages: ServicePackage[] = [
    {
      id: 'web-static',
      icon: 'web',
      title: {
        id: 'Web Profil, Katalog & Booking Ringan',
        en: 'Fast Business Web & Booking Site'
      },
      price: {
        id: 'Mulai < Rp 1 Juta (Biaya Server Rp 0/bln)',
        en: 'Starts under $65 ($0/mo hosting)'
      },
      problem: {
        id: 'Butuh website profesional yang cepat di HP tanpa tagihan hosting/VPS bulanan yang mahal.',
        en: 'Need a fast, mobile-first business website without recurring monthly VPS or hosting bills.'
      },
      deliverables: {
        id: [
          'Desain responsif rapi siap pakai di HP & desktop',
          'Tombol langsung ke WhatsApp / formulir booking',
          'Deploy ke GitHub/Cloudflare Pages (gratis selamanya)'
        ],
        en: [
          'Clean mobile-first responsive interface',
          'Direct WhatsApp & booking conversion flow',
          'Deployed to GitHub/Cloudflare Pages ($0 hosting)'
        ]
      },
      proofProjectId: 'research-bench',
      proofLabel: { id: 'Lihat Contoh: Research Bench', en: 'See Proof: Research Bench' }
    },
    {
      id: 'data-automation',
      icon: 'data',
      title: {
        id: 'Otomasi Olah Data, Excel & Laporan PDF',
        en: 'Data Pipeline, Excel & Automated Reports'
      },
      price: {
        id: 'Mulai < Rp 1 Juta (Sekali Jadi)',
        en: 'Starts under $65 (One-Time)'
      },
      problem: {
        id: 'Sering lembur merapikan ribuan baris Excel/CSV, rekap Google Sheet, atau membuat laporan PDF berulang.',
        en: 'Spending hours cleaning messy spreadsheets, combining CSVs, or formatting recurring PDF reports.'
      },
      deliverables: {
        id: [
          'Skrip otomatis pembersihan & agregasi data (hitungan detik)',
          'Ekspor rapi ke Google Sheet multi-tab atau PDF formal',
          'Panduan pakai ringkas + garansi perbaikan bug awal'
        ],
        en: [
          'Automated data cleaning & aggregation script',
          'Clean export to multi-tab Sheets or formatted PDF',
          'Clear usage guide + initial bug-fix guarantee'
        ]
      },
      proofProjectId: 'aina',
      proofLabel: { id: 'Lihat Bukti: Otomasi Sheet & PDF', en: 'See Proof: Sheet & PDF' }
    },
    {
      id: 'wa-bot',
      icon: 'bot',
      title: {
        id: 'Bot WhatsApp & Integrasi AI Ringkas',
        en: 'WhatsApp Bot & AI Workflow Integration'
      },
      price: {
        id: 'Paket MVP < Rp 1 Juta (Menyesuaikan)',
        en: 'MVP Package under $65 (Flexible)'
      },
      problem: {
        id: 'Orderan, notifikasi tim, atau tanya jawab berulang di WhatsApp keteteran karena ditangani manual.',
        en: 'Customer inquiries, order alerts, or team updates on WhatsApp are getting missed manually.'
      },
      deliverables: {
        id: [
          'Integrasi notifikasi WhatsApp otomatis ke Google Sheet/Form',
          'Auto-reply pintar atau ringkasan laporan harian ke grup WA',
          'Arsitektur hemat RAM & mudah dikembangkan ke skala penuh'
        ],
        en: [
          'Automated WhatsApp alerts linked to Google Sheets/Forms',
          'Smart auto-reply or daily summary digests to WA groups',
          'Low-RAM architecture ready to scale when needed'
        ]
      },
      proofProjectId: 'cerdas',
      proofLabel: { id: 'Lihat Bukti: Cerdas & Aina', en: 'See Proof: Cerdas & Aina' }
    }
  ];

  function openProof(projectId: string) {
    const found = projects.find((p) => p.id === projectId);
    if (found) onOpenModal(found);
  }
</script>

<section id="layanan" class="py-14 sm:py-20 border-b border-neutral-900 bg-neutral-950">
  <div class="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
    <div class="max-w-2xl space-y-2">
      <div class="font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold">
        {locale === 'id' ? 'Layanan Freelance & Paket Masuk' : 'Freelance Starter Solutions'}
      </div>
      <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-white">
        {locale === 'id'
          ? 'Mulai dari Masalah Spesifik Anda — Biaya Transparan'
          : 'Start with Your Specific Bottleneck — Transparent Scope'}
      </h2>
      <p class="text-sm text-neutral-400 font-reading leading-relaxed">
        {locale === 'id'
          ? 'Tidak perlu langsung membangun sistem mahal. Anda bisa mulai dari paket ringan di bawah Rp 1 juta (menyesuaikan kerumitan), melihat hasilnya bekerja, lalu mengembangkannya sesuai kebutuhan.'
          : 'No need to commit to an expensive full-scale build on day one. Start with a focused starter scope under $65, verify real results, and expand as needed.'}
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      {#each packages as pkg (pkg.id)}
        <div class="flex flex-col justify-between rounded-xl border border-neutral-800 bg-neutral-900/40 p-6 space-y-5 hover:border-neutral-700 transition-colors">
          <div class="space-y-4">
            <div class="flex items-center justify-between gap-2">
              <div class="h-10 w-10 rounded-lg border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                {#if pkg.icon === 'web'}
                  <Globe class="h-5 w-5" />
                {:else if pkg.icon === 'data'}
                  <FileSpreadsheet class="h-5 w-5" />
                {:else}
                  <Bot class="h-5 w-5" />
                {/if}
              </div>
              <span class="rounded-full border border-emerald-500/30 bg-emerald-950/40 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                {pkg.price[locale]}
              </span>
            </div>

            <div class="space-y-2">
              <h3 class="text-lg font-bold text-white leading-snug">{pkg.title[locale]}</h3>
              <p class="text-xs sm:text-sm text-neutral-300 font-reading leading-relaxed">
                {pkg.problem[locale]}
              </p>
            </div>

            <ul class="space-y-2 pt-2 border-t border-neutral-800/80 text-xs text-neutral-300">
              {#each pkg.deliverables[locale] as item}
                <li class="flex items-start gap-2">
                  <CheckCircle2 class="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              {/each}
            </ul>
          </div>

          <div class="space-y-2.5 pt-2">
            <button
              type="button"
              onclick={() => openProof(pkg.proofProjectId)}
              class="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 font-mono text-xs text-neutral-200 hover:border-emerald-500/50 hover:text-emerald-300 transition-colors cursor-pointer min-h-[44px]"
            >
              <span>{pkg.proofLabel[locale]}</span>
              <ArrowUpRight class="h-3.5 w-3.5" />
            </button>

            <a
              href={`https://wa.me/6289625345646?text=${encodeURIComponent(`Halo Ihza, saya tertarik diskusi paket "${pkg.title.id}".`)}`}
              target="_blank"
              rel="noopener noreferrer"
              class="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-3.5 py-2 font-sans text-xs font-semibold text-neutral-950 hover:bg-emerald-400 transition-colors min-h-[44px]"
            >
              <MessageSquare class="h-4 w-4" />
              <span>{locale === 'id' ? 'Diskusi Paket Ini di WhatsApp' : 'Discuss on WhatsApp'}</span>
            </a>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

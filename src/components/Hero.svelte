<script lang="ts">
  import type { Locale } from '../types/portfolio';
  import { MessageSquare, ArrowDown, MapPin } from 'lucide-svelte';

  interface Props {
    locale: Locale;
  }

  let { locale }: Props = $props();
</script>

<section class="border-b border-stone-200 dark:border-neutral-900 py-10 sm:py-16">
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      <!-- Left: Clear Outcome-First Proposition -->
      <div class="lg:col-span-7 space-y-5">
        <h1 class="text-3xl sm:text-5xl font-bold tracking-tight text-neutral-950 dark:text-white leading-[1.15]">
          {locale === 'id'
            ? 'Website cepat tanpa biaya server bulanan, otomasi data, dan bot WhatsApp untuk bisnis.'
            : 'Fast zero-hosting business websites, data automation, and WhatsApp workflows.'}
        </h1>

        <p class="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 font-reading leading-relaxed max-w-2xl">
          {locale === 'id'
            ? 'Saya membantu pemilik usaha, admin kantor, dan tim kecil mengganti rekap Excel manual yang lambat menjadi sistem otomatis yang langsung jalan di HP.'
            : 'I help business owners and small teams replace slow manual spreadsheet recaps with fast web tools and reliable WhatsApp automation.'}
        </p>

        <div class="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="#layanan"
            class="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-500 dark:text-neutral-950 dark:hover:bg-emerald-400 transition-colors min-h-[44px]"
          >
            <span>{locale === 'id' ? 'Lihat Paket & Estimasi Biaya' : 'View Packages & Pricing'}</span>
            <ArrowDown class="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="https://wa.me/6289625345646?text=Halo%20Ihza%2C%20saya%20mau%20konsultasi%20soal%20pembuatan%20web%2Fotomasi%20data."
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-neutral-900 hover:border-emerald-700 hover:text-emerald-800 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:border-emerald-500/60 dark:hover:text-emerald-300 transition-colors min-h-[44px]"
          >
            <MessageSquare class="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            <span>{locale === 'id' ? 'Diskusi di WhatsApp' : 'Chat on WhatsApp'}</span>
          </a>
        </div>

        <div class="pt-1">
          <a
            href="#karya"
            class="inline-flex items-center text-sm font-medium text-emerald-800 underline underline-offset-4 hover:text-emerald-950 dark:text-emerald-400 dark:hover:text-emerald-300 min-h-[44px]"
          >
            {locale === 'id' ? 'Coba karya yang sudah live & lihat rencana demo berikutnya' : 'Try live work & see upcoming demos'}
          </a>
        </div>
      </div>

      <!-- Right: Clean Framed Portrait Card -->
      <div class="lg:col-span-5 flex justify-center lg:justify-end">
        <div class="w-full max-w-[290px] rounded-2xl border border-stone-200 bg-white p-3 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
          <img
            src="/profile.jpg"
            alt="Ihza Fikri Zaki Karunia"
            width="264"
            height="264"
            fetchpriority="high"
            loading="eager"
            class="w-full aspect-square rounded-xl object-cover object-top bg-stone-100 dark:bg-neutral-950"
          />
          <div class="mt-3 space-y-1 px-1 pb-1">
            <div class="text-sm font-bold text-neutral-950 dark:text-white">
              Ihza Fikri Zaki Karunia
            </div>
            <div class="text-xs text-neutral-600 dark:text-neutral-400">
              {locale === 'id' ? 'Sarjana Terapan Statistika Komputasi' : 'B.App.Sc. Computational Statistics'}
            </div>
            <div class="flex items-center gap-1.5 pt-1 font-mono text-xs text-neutral-600 dark:text-neutral-400">
              <MapPin class="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
              <span>Indonesia (Remote)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

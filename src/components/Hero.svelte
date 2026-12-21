<script lang="ts">
  import type { Locale } from '../types/portfolio';
  import { MessageSquare } from 'lucide-svelte';

  interface Props {
    locale: Locale;
  }

  let { locale }: Props = $props();
</script>

<section data-rv-section data-rv-hero class="border-b border-[#d6cfc2] dark:border-[#2e2a26] py-12 sm:py-16">
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      <!-- Left: Editorial Headline & Outcome-First Copy -->
      <div class="lg:col-span-8 space-y-6">
        <h1 data-rv-resize class="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-medium tracking-[-0.02em] text-[#161513] dark:text-[#f4f0e8] leading-[1.08]">
          {#if locale === 'id'}
            Website cepat tanpa biaya server bulanan, otomasi data, dan bot WhatsApp yang
            <em data-rv-highlight="sweep" class="italic text-[#9a3412] dark:text-[#d97757]">langsung bekerja</em>.
          {:else}
            Zero-hosting business websites, data automation, and WhatsApp systems that
            <em data-rv-highlight="sweep" class="italic text-[#9a3412] dark:text-[#d97757]">actually run</em>.
          {/if}
        </h1>

        <p data-rv-type class="text-base sm:text-lg text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed max-w-2xl">
          {locale === 'id'
            ? 'Saya membantu pemilik usaha, admin kantor, dan tim kecil mengganti rekap Excel manual yang lambat menjadi sistem otomatis yang langsung jalan di HP.'
            : 'I help business owners and small teams replace slow manual spreadsheet recaps with fast web tools and reliable WhatsApp automation.'}
        </p>

        <div class="flex flex-wrap items-center gap-3 pt-1">
          <a
            data-rv-frame
            href="#layanan"
            class="inline-flex items-center justify-center rounded-md bg-[#1b4332] px-5 py-3 text-sm font-semibold text-white hover:bg-[#143326] dark:bg-[#d97757] dark:text-[#121110] dark:hover:bg-[#e68767] transition-colors min-h-[44px]"
          >
            {locale === 'id' ? 'Lihat Layanan & Model Kerja' : 'View Services & Capabilities'}
          </a>

          <a
            data-rv-frame
            href="https://wa.me/6289625345646?text=Halo%20Ihza%2C%20saya%20mau%20konsultasi%20soal%20pembuatan%20web%2Fotomasi%20data."
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-md border border-[#c7bfb0] bg-[#faf8f3] px-5 py-3 text-sm font-semibold text-[#161513] hover:border-[#1b4332] hover:text-[#1b4332] dark:border-[#332f2a] dark:bg-[#1a1816] dark:text-[#f4f0e8] dark:hover:border-[#d97757] transition-colors min-h-[44px]"
          >
            <MessageSquare class="h-4 w-4 text-[#1b4332] dark:text-[#d97757]" aria-hidden="true" />
            <span>{locale === 'id' ? 'Diskusi di WhatsApp' : 'Chat on WhatsApp'}</span>
          </a>
        </div>

        <div>
          <a
            href="#karya"
            class="inline-flex items-center text-sm font-medium text-[#1b4332] underline underline-offset-4 hover:text-[#143326] dark:text-[#d97757] dark:hover:text-[#e69a7e] min-h-[44px]"
          >
            {locale === 'id' ? 'Coba karya yang sudah live & lihat rencana demo berikutnya' : 'Try live work & see upcoming demos'}
          </a>
        </div>
      </div>

      <!-- Right: Sharp Architectural Portrait Mat (No Floating Box) -->
      <div class="lg:col-span-4 flex justify-center lg:justify-end">
        <figure data-rv-frame data-rv-orbit class="w-full max-w-[272px] border border-[#d6cfc2] bg-[#faf8f3] p-2.5 rounded-sm dark:border-[#2e2a26] dark:bg-[#1a1816]">
          <img
            data-rv-frame
            src="/profile.jpg"
            alt="Ihza Fikri Zaki Karunia"
            width="252"
            height="252"
            fetchpriority="high"
            loading="eager"
            class="w-full aspect-square rounded-[2px] object-cover object-top bg-[#ebe5da] dark:bg-[#121110]"
          />
          <figcaption data-rv-frame class="mt-3 pt-2.5 border-t border-[#d6cfc2] dark:border-[#2e2a26] space-y-0.5">
            <div class="text-sm font-semibold text-[#161513] dark:text-[#f4f0e8]">
              Ihza Fikri Zaki Karunia
            </div>
            <div class="text-xs text-[#524d46] dark:text-[#a8a29e]">
              {locale === 'id' ? 'Sarjana Terapan Statistika Komputasi' : 'B.App.Sc. Computational Statistics'}
            </div>
            <div class="font-mono text-[11px] text-[#9a3412] dark:text-[#d97757] pt-0.5">
              Remote, Indonesia
            </div>
          </figcaption>
        </figure>
      </div>
    </div>
  </div>
</section>

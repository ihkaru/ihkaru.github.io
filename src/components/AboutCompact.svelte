<script lang="ts">
  import type { Locale } from '../types/portfolio';
  import CountNumber from './atoms/CountNumber.svelte';
  import { MessageSquare, Mail, Linkedin, Github } from 'lucide-svelte';

  interface Props {
    locale: Locale;
    onOpenEngineering: () => void;
  }

  let { locale, onOpenEngineering }: Props = $props();
</script>

<section id="tentang" data-rv-section class="py-12 sm:py-16">
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div class="lg:col-span-7 space-y-4">
        <div class="font-mono text-xs text-[#9a3412] dark:text-[#d97757] font-medium">
          04 / {locale === 'id' ? 'Tentang & kontak' : 'About & contact'}
        </div>
        <h2 class="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#161513] dark:text-[#f4f0e8]">
          Ihza Fikri Zaki Karunia
        </h2>
        <p class="text-sm sm:text-base text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed max-w-xl">
          {#if locale === 'id'}
            Lulusan D-IV Statistika Komputasi (2018-2022) dengan pengalaman lebih dari
            <CountNumber value={3} suffix=" tahun" class="font-semibold text-[#161513] dark:text-[#f4f0e8]" />
            merancang sistem pengolahan data, aplikasi web hemat sumber daya, dan otomasi WhatsApp. Fokus utama saya adalah memastikan sistem yang dibuat ringan di HP dan tidak membebani biaya operasional bulanan Anda.
          {:else}
            Applied Statistics & Computing graduate (2018-2022) with
            <CountNumber value={3} suffix="+ years" class="font-semibold text-[#161513] dark:text-[#f4f0e8]" />
            of experience building data processing pipelines, lightweight web applications, and WhatsApp automation. My focus is shipping systems that stay fast on mobile and keep monthly server costs near zero.
          {/if}
        </p>

        <div class="pt-1">
          <button
            data-rv-frame
            type="button"
            onclick={onOpenEngineering}
            class="inline-flex items-center rounded-md border border-[#c7bfb0] bg-[#faf8f3] px-4 py-2.5 text-xs font-mono font-medium text-[#161513] hover:border-[#1b4332] hover:text-[#1b4332] dark:border-[#332f2a] dark:bg-[#1a1816] dark:text-[#f4f0e8] dark:hover:border-[#d97757] min-h-[44px]"
          >
            {locale === 'id'
              ? 'Untuk Rekruter / CTO: Buka Portofolio Systems Engineering'
              : 'For Recruiters / CTOs: Open Systems Engineering View'}
          </button>
        </div>
      </div>

      <div class="lg:col-span-5 divide-y divide-[#d6cfc2] border-y border-[#d6cfc2] dark:divide-[#2e2a26] dark:border-[#2e2a26]">
        <a
          data-rv-frame
          href="https://wa.me/6289625345646"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-between gap-2 py-3.5 text-sm font-medium text-[#161513] hover:text-[#1b4332] dark:text-[#f4f0e8] dark:hover:text-[#d97757] min-h-[44px]"
        >
          <span class="flex items-center gap-2.5">
            <MessageSquare class="h-4 w-4 text-[#1b4332] dark:text-[#d97757] shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </span>
          <span class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">089625345646</span>
        </a>

        <a
          data-rv-frame
          href="mailto:ihza2karunia@gmail.com"
          class="flex items-center justify-between gap-2 py-3.5 text-sm font-medium text-[#161513] hover:text-[#1b4332] dark:text-[#f4f0e8] dark:hover:text-[#d97757] min-h-[44px]"
        >
          <span class="flex items-center gap-2.5">
            <Mail class="h-4 w-4 text-[#524d46] dark:text-[#a8a29e] shrink-0" aria-hidden="true" />
            <span>Email</span>
          </span>
          <span class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e] truncate">ihza2karunia@gmail.com</span>
        </a>

        <a
          data-rv-frame
          href="https://www.linkedin.com/in/ihza-fikri-zaki-karunia-89463519b"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-between gap-2 py-3.5 text-sm font-medium text-[#161513] hover:text-[#1b4332] dark:text-[#f4f0e8] dark:hover:text-[#d97757] min-h-[44px]"
        >
          <span class="flex items-center gap-2.5">
            <Linkedin class="h-4 w-4 text-[#524d46] dark:text-[#a8a29e] shrink-0" aria-hidden="true" />
            <span>LinkedIn</span>
          </span>
          <span class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">ihza-fikri-zaki-karunia</span>
        </a>

        <a
          data-rv-frame
          href="https://github.com/ihkaru"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-between gap-2 py-3.5 text-sm font-medium text-[#161513] hover:text-[#1b4332] dark:text-[#f4f0e8] dark:hover:text-[#d97757] min-h-[44px]"
        >
          <span class="flex items-center gap-2.5">
            <Github class="h-4 w-4 text-[#524d46] dark:text-[#a8a29e] shrink-0" aria-hidden="true" />
            <span>GitHub</span>
          </span>
          <span class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">@ihkaru</span>
        </a>
      </div>
    </div>
  </div>
</section>

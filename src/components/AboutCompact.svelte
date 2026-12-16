<script lang="ts">
  import type { Locale } from '../types/portfolio';
  import { MessageSquare, Mail, Linkedin, Github, Code2, ArrowUpRight } from 'lucide-svelte';

  interface Props {
    locale: Locale;
    onOpenEngineering: () => void;
  }

  let { locale, onOpenEngineering }: Props = $props();
</script>

<section id="tentang" class="py-12 sm:py-16">
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <div
      class="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-neutral-800 dark:bg-neutral-900/50"
    >
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div class="lg:col-span-7 space-y-4">
          <div class="font-mono text-xs uppercase tracking-wider text-emerald-800 dark:text-emerald-400 font-semibold">
            {locale === 'id' ? 'Tentang Saya' : 'About Me'}
          </div>
          <h2 class="text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
            Ihza Fikri Zaki Karunia
          </h2>
          <p class="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 font-reading leading-relaxed">
            {locale === 'id'
              ? 'Lulusan D-IV Statistika Komputasi (2018-2022) dengan pengalaman lebih dari 3 tahun merancang sistem pengolahan data, aplikasi web hemat sumber daya, dan otomasi WhatsApp. Fokus utama saya adalah memastikan sistem yang dibuat benar-benar ringan, mudah dipakai di HP, dan tidak membebani biaya operasional bulanan Anda.'
              : 'Applied Statistics & Computing graduate (2018-2022) with 3+ years of experience building data processing pipelines, lightweight web applications, and WhatsApp automation. My focus is shipping systems that stay fast on mobile and keep monthly server costs near zero.'}
          </p>

          <div class="pt-1">
            <button
              type="button"
              onclick={onOpenEngineering}
              class="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-xs font-mono font-semibold text-neutral-800 hover:border-emerald-700 hover:text-emerald-800 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200 min-h-[44px]"
            >
              <Code2 class="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
              <span>
                {locale === 'id'
                  ? 'Untuk Rekruter / CTO: Lihat Portofolio Systems Engineering'
                  : 'For Recruiters / CTOs: Open Systems Engineering View'}
              </span>
              <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div class="lg:col-span-5 space-y-2.5">
          <div class="font-mono text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400 pb-1">
            {locale === 'id' ? 'Saluran Kontak Langsung' : 'Direct Channels'}
          </div>

          <a
            href="https://wa.me/6289625345646"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center justify-between gap-2 rounded-xl border border-emerald-700/25 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-950 hover:border-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/30 dark:text-emerald-200 min-h-[44px]"
          >
            <span class="flex items-center gap-2.5">
              <MessageSquare class="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </span>
            <span class="font-mono text-xs">089625345646</span>
          </a>

          <a
            href="mailto:ihza2karunia@gmail.com"
            class="flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm font-medium text-neutral-800 hover:border-stone-400 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200 min-h-[44px]"
          >
            <span class="flex items-center gap-2.5">
              <Mail class="h-4 w-4 text-neutral-500 shrink-0" aria-hidden="true" />
              <span>Email</span>
            </span>
            <span class="font-mono text-xs truncate">ihza2karunia@gmail.com</span>
          </a>

          <div class="grid grid-cols-2 gap-2.5">
            <a
              href="https://www.linkedin.com/in/ihza-fikri-zaki-karunia-89463519b"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center justify-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-xs font-mono font-semibold text-neutral-800 hover:border-stone-400 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200 min-h-[44px]"
            >
              <Linkedin class="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href="https://github.com/ihkaru"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center justify-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-xs font-mono font-semibold text-neutral-800 hover:border-stone-400 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200 min-h-[44px]"
            >
              <Github class="h-4 w-4" aria-hidden="true" />
              <span>@ihkaru</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

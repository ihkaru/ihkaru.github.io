<script lang="ts">
  import type { Locale, SiteView } from '../types/portfolio';
  import { Github, Mail, Linkedin, MessageSquare } from 'lucide-svelte';

  interface Props {
    locale: Locale;
    activeView: SiteView;
    onSelectView: (view: SiteView) => void;
  }

  let { locale, activeView, onSelectView }: Props = $props();
</script>

<footer class="border-t border-stone-200 bg-stone-100/70 py-10 text-neutral-600 dark:border-neutral-900 dark:bg-neutral-950 dark:text-neutral-400">
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <div class="flex flex-col sm:flex-row items-center justify-between gap-6">
      <div class="space-y-1 text-center sm:text-left">
        <div class="flex items-center justify-center sm:justify-start gap-2 font-mono text-sm text-neutral-900 dark:text-neutral-200 font-bold">
          <span class="text-emerald-700 dark:text-emerald-400">&gt;</span>
          <span>Ihza Fikri Zaki Karunia (ihkaru)</span>
        </div>
        <p class="text-xs font-reading text-neutral-600 dark:text-neutral-500">
          {locale === 'id'
            ? 'Web Cepat Rp 0 Hosting, Otomasi Data & Systems Engineering.'
            : 'Zero-Hosting Web, Data Automation & Systems Engineering.'}
        </p>
      </div>

      <div class="flex flex-wrap items-center justify-center gap-3 text-xs font-mono">
        <button
          type="button"
          onclick={() => {
            onSelectView(activeView === 'services' ? 'engineering' : 'services');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          class="rounded-md border border-stone-300 bg-white px-3 py-2 text-neutral-800 hover:border-emerald-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 min-h-[44px]"
        >
          {activeView === 'services'
            ? 'Engineering Mode'
            : locale === 'id'
              ? 'Mode Layanan'
              : 'Services Mode'}
        </button>

        <a
          href="https://wa.me/6289625345646"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 px-2 py-2 hover:text-emerald-700 dark:hover:text-emerald-400 min-h-[44px]"
        >
          <MessageSquare class="h-3.5 w-3.5" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <a
          href="https://www.linkedin.com/in/ihza-fikri-zaki-karunia-89463519b"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 px-2 py-2 hover:text-blue-700 dark:hover:text-blue-400 min-h-[44px]"
        >
          <Linkedin class="h-3.5 w-3.5" aria-hidden="true" />
          <span>LinkedIn</span>
        </a>
        <a
          href="mailto:ihza2karunia@gmail.com"
          class="inline-flex items-center gap-1.5 px-2 py-2 hover:text-neutral-950 dark:hover:text-white min-h-[44px]"
        >
          <Mail class="h-3.5 w-3.5" aria-hidden="true" />
          <span>Email</span>
        </a>
        <a
          href="https://github.com/ihkaru"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 px-2 py-2 hover:text-neutral-950 dark:hover:text-white min-h-[44px]"
        >
          <Github class="h-3.5 w-3.5" aria-hidden="true" />
          <span>ihkaru</span>
        </a>
      </div>
    </div>
  </div>
</footer>

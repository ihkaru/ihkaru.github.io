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

<footer class="border-t border-[#d6cfc2] bg-[#ebe5da]/60 py-10 text-[#524d46] dark:border-[#2e2a26] dark:bg-[#121110] dark:text-[#a8a29e]">
  <div class="mx-auto max-w-6xl px-4 sm:px-6">
    <div class="flex flex-col sm:flex-row items-center justify-between gap-6">
      <div class="space-y-1 text-center sm:text-left">
        <div class="font-display text-lg text-[#161513] dark:text-[#f4f0e8] font-medium">
          Ihza Fikri Zaki Karunia (ihkaru<span class="text-[#9a3412] dark:text-[#d97757]">.</span>)
        </div>
        <p class="text-xs font-reading text-[#524d46] dark:text-[#a8a29e]">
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
          class="rounded-md border border-[#c7bfb0] bg-[#faf8f3] px-3 py-2 text-[#161513] hover:border-[#1b4332] dark:border-[#2e2a26] dark:bg-[#1a1816] dark:text-[#f4f0e8] min-h-[44px]"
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
          class="inline-flex items-center gap-1.5 px-2 py-2 hover:text-[#1b4332] dark:hover:text-[#d97757] min-h-[44px]"
        >
          <MessageSquare class="h-3.5 w-3.5" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <a
          href="https://www.linkedin.com/in/ihza-fikri-zaki-karunia-89463519b"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 px-2 py-2 hover:text-[#1b4332] dark:hover:text-[#d97757] min-h-[44px]"
        >
          <Linkedin class="h-3.5 w-3.5" aria-hidden="true" />
          <span>LinkedIn</span>
        </a>
        <a
          href="mailto:ihza2karunia@gmail.com"
          class="inline-flex items-center gap-1.5 px-2 py-2 hover:text-[#161513] dark:hover:text-[#f4f0e8] min-h-[44px]"
        >
          <Mail class="h-3.5 w-3.5" aria-hidden="true" />
          <span>Email</span>
        </a>
        <a
          href="https://github.com/ihkaru"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 px-2 py-2 hover:text-[#161513] dark:hover:text-[#f4f0e8] min-h-[44px]"
        >
          <Github class="h-3.5 w-3.5" aria-hidden="true" />
          <span>ihkaru</span>
        </a>
      </div>
    </div>
  </div>
</footer>

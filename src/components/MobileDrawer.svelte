<script lang="ts">
  import type { Locale, SiteView, ThemeMode } from '../types/portfolio';
  import { cn } from '../lib/utils';
  import { X, Sun, Moon, Globe, MessageSquare, Mail, Linkedin, Briefcase, Code2 } from 'lucide-svelte';

  interface Props {
    open: boolean;
    locale: Locale;
    theme: ThemeMode;
    activeView: SiteView;
    onClose: () => void;
    onSelectView: (view: SiteView) => void;
    onToggleLocale: () => void;
    onToggleTheme: () => void;
  }

  let {
    open,
    locale,
    theme,
    activeView,
    onClose,
    onSelectView,
    onToggleLocale,
    onToggleTheme
  }: Props = $props();

  const anchors = [
    { href: '#layanan', label: { id: 'Paket Layanan', en: 'Service Packages' } },
    { href: '#karya', label: { id: 'Karya & Demo', en: 'Work & Demos' } },
    { href: '#alur', label: { id: 'Alur Kerja & FAQ', en: 'Workflow & FAQ' } },
    { href: '#tentang', label: { id: 'Tentang & Kontak', en: 'About & Contact' } }
  ];

  function switchView(view: SiteView) {
    onSelectView(view);
    onClose();
  }
</script>

<svelte:window
  onkeydown={(e) => {
    if (open && e.key === 'Escape') {
      onClose();
    }
  }}
/>

<aside
  class="fixed right-0 top-0 bottom-0 w-80 max-w-[85vw] border-l border-stone-200 bg-stone-50 p-5 flex flex-col justify-between shadow-2xl dark:border-neutral-800 dark:bg-neutral-950 will-change-transform [transform:translate3d(0,0,0)] overflow-y-auto"
  role="dialog"
  aria-modal="true"
  aria-label="Menu navigasi"
>
      <div class="space-y-6">
        <div class="flex items-center justify-between pb-4 border-b border-stone-200 dark:border-neutral-800">
          <span class="font-mono text-sm font-bold text-neutral-900 dark:text-white">&gt; ihkaru</span>
          <button
            type="button"
            onclick={onClose}
            class="inline-flex items-center justify-center rounded-lg border border-stone-300 bg-white p-2 text-neutral-700 hover:text-neutral-950 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 min-h-[44px] min-w-[44px]"
            aria-label="Tutup menu"
          >
            <X class="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <!-- Mode Switcher -->
        <div class="space-y-2">
          <div class="font-mono text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            {locale === 'id' ? 'Mode Portofolio' : 'Portfolio Mode'}
          </div>
          <div class="grid grid-cols-2 gap-2">
            <button
              type="button"
              onclick={() => switchView('services')}
              class={cn(
                'flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-xs font-semibold min-h-[44px]',
                activeView === 'services'
                  ? 'border-emerald-700 bg-emerald-50 text-emerald-900 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300'
                  : 'border-stone-300 bg-white text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300'
              )}
            >
              <Briefcase class="h-3.5 w-3.5" aria-hidden="true" />
              <span>{locale === 'id' ? 'Jasa & Demo' : 'Services'}</span>
            </button>
            <button
              type="button"
              onclick={() => switchView('engineering')}
              class={cn(
                'flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-xs font-semibold min-h-[44px]',
                activeView === 'engineering'
                  ? 'border-emerald-700 bg-emerald-50 text-emerald-900 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300'
                  : 'border-stone-300 bg-white text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300'
              )}
            >
              <Code2 class="h-3.5 w-3.5" aria-hidden="true" />
              <span>Engineering</span>
            </button>
          </div>
        </div>

        {#if activeView === 'services'}
          <nav class="space-y-2" aria-label="Navigasi bagian halaman">
            <div class="font-mono text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              {locale === 'id' ? 'Navigasi Halaman' : 'Sections'}
            </div>
            {#each anchors as item}
              <a
                href={item.href}
                onclick={onClose}
                class="flex items-center rounded-lg border border-stone-200 bg-white px-3.5 py-2.5 text-sm font-medium text-neutral-800 hover:border-emerald-700/40 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 min-h-[44px]"
              >
                {item.label[locale]}
              </a>
            {/each}
          </nav>
        {/if}

        <!-- Preferences -->
        <div class="space-y-2">
          <div class="font-mono text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            {locale === 'id' ? 'Tampilan & Bahasa' : 'Preferences'}
          </div>
          <div class="grid grid-cols-2 gap-2">
            <button
              type="button"
              onclick={onToggleTheme}
              class="flex items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 min-h-[44px]"
            >
              {#if theme === 'dark'}
                <Sun class="h-3.5 w-3.5" aria-hidden="true" />
                <span>Light</span>
              {:else}
                <Moon class="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dark</span>
              {/if}
            </button>
            <button
              type="button"
              onclick={onToggleLocale}
              class="flex items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-mono font-semibold text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 min-h-[44px]"
            >
              <Globe class="h-3.5 w-3.5" aria-hidden="true" />
              <span>{locale.toUpperCase()}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Direct Contacts -->
      <div class="pt-6 mt-6 border-t border-stone-200 dark:border-neutral-800 space-y-2.5">
        <a
          href="https://wa.me/6289625345646"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-500 dark:text-neutral-950 min-h-[44px]"
        >
          <MessageSquare class="h-4 w-4" aria-hidden="true" />
          <span>Chat WhatsApp (089625345646)</span>
        </a>
        <div class="grid grid-cols-2 gap-2 text-xs">
          <a
            href="mailto:ihza2karunia@gmail.com"
            class="flex items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 min-h-[44px]"
          >
            <Mail class="h-3.5 w-3.5" aria-hidden="true" />
            <span>Email</span>
          </a>
          <a
            href="https://www.linkedin.com/in/ihza-fikri-zaki-karunia-89463519b"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 min-h-[44px]"
          >
            <Linkedin class="h-3.5 w-3.5" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </aside>

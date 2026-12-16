<script lang="ts">
  import type { Locale, SiteView, ThemeMode } from '../types/portfolio';
  import { cn } from '../lib/utils';
  import { X, Sun, Moon, Globe, MessageSquare, Mail, Linkedin } from 'lucide-svelte';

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
  class="fixed right-0 top-0 bottom-0 w-80 max-w-[85vw] border-l border-[#d6cfc2] bg-[#f4f0e8] p-5 flex flex-col justify-between shadow-2xl dark:border-[#2e2a26] dark:bg-[#121110] will-change-transform [transform:translate3d(0,0,0)] overflow-y-auto"
  role="dialog"
  aria-modal="true"
  aria-label="Menu navigasi"
>
  <div class="space-y-6">
    <div class="flex items-center justify-between pb-4 border-b border-[#d6cfc2] dark:border-[#2e2a26]">
      <span class="font-display text-xl font-medium text-[#161513] dark:text-[#f4f0e8]">
        ihkaru<span class="text-[#9a3412] dark:text-[#d97757]">.</span>
      </span>
      <button
        type="button"
        onclick={onClose}
        class="inline-flex items-center justify-center rounded-md border border-[#d6cfc2] bg-[#faf8f3] p-2 text-[#524d46] hover:text-[#161513] dark:border-[#2e2a26] dark:bg-[#1a1816] dark:text-[#a8a29e] min-h-[44px] min-w-[44px]"
        aria-label="Tutup menu"
      >
        <X class="h-4 w-4" aria-hidden="true" />
      </button>
    </div>

    <!-- Mode Switcher -->
    <div class="space-y-2">
      <div class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">
        {locale === 'id' ? 'Mode portofolio' : 'Portfolio mode'}
      </div>
      <div class="grid grid-cols-2 gap-2">
        <button
          type="button"
          onclick={() => switchView('services')}
          class={cn(
            'rounded-md border px-3 py-2.5 text-xs font-semibold min-h-[44px]',
            activeView === 'services'
              ? 'border-[#1b4332] bg-[#1b4332] text-white dark:border-[#d97757] dark:bg-[#d97757] dark:text-[#121110]'
              : 'border-[#d6cfc2] bg-[#faf8f3] text-[#161513] dark:border-[#2e2a26] dark:bg-[#1a1816] dark:text-[#f4f0e8]'
          )}
        >
          {locale === 'id' ? 'Jasa & Demo' : 'Services'}
        </button>
        <button
          type="button"
          onclick={() => switchView('engineering')}
          class={cn(
            'rounded-md border px-3 py-2.5 text-xs font-semibold min-h-[44px]',
            activeView === 'engineering'
              ? 'border-[#1b4332] bg-[#1b4332] text-white dark:border-[#d97757] dark:bg-[#d97757] dark:text-[#121110]'
              : 'border-[#d6cfc2] bg-[#faf8f3] text-[#161513] dark:border-[#2e2a26] dark:bg-[#1a1816] dark:text-[#f4f0e8]'
          )}
        >
          Engineering
        </button>
      </div>
    </div>

    {#if activeView === 'services'}
      <nav class="space-y-1.5" aria-label="Navigasi bagian halaman">
        <div class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e] pb-1">
          {locale === 'id' ? 'Bagian halaman' : 'Sections'}
        </div>
        {#each anchors as item}
          <a
            href={item.href}
            onclick={onClose}
            class="flex items-center rounded-md border border-[#d6cfc2] bg-[#faf8f3] px-3.5 py-2.5 text-sm font-medium text-[#161513] hover:border-[#1b4332] dark:border-[#2e2a26] dark:bg-[#1a1816] dark:text-[#f4f0e8] min-h-[44px]"
          >
            {item.label[locale]}
          </a>
        {/each}
      </nav>
    {/if}

    <!-- Preferences -->
    <div class="space-y-2">
      <div class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">
        {locale === 'id' ? 'Tampilan & bahasa' : 'Preferences'}
      </div>
      <div class="grid grid-cols-2 gap-2">
        <button
          type="button"
          onclick={onToggleTheme}
          class="flex items-center justify-center gap-2 rounded-md border border-[#d6cfc2] bg-[#faf8f3] px-3 py-2 text-xs font-medium text-[#161513] dark:border-[#2e2a26] dark:bg-[#1a1816] dark:text-[#f4f0e8] min-h-[44px]"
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
          class="flex items-center justify-center gap-2 rounded-md border border-[#d6cfc2] bg-[#faf8f3] px-3 py-2 text-xs font-mono font-medium text-[#161513] dark:border-[#2e2a26] dark:bg-[#1a1816] dark:text-[#f4f0e8] min-h-[44px]"
        >
          <Globe class="h-3.5 w-3.5" aria-hidden="true" />
          <span>{locale.toUpperCase()}</span>
        </button>
      </div>
    </div>
  </div>

  <!-- Direct Contacts -->
  <div class="pt-6 mt-6 border-t border-[#d6cfc2] dark:border-[#2e2a26] space-y-2.5">
    <a
      href="https://wa.me/6289625345646"
      target="_blank"
      rel="noopener noreferrer"
      class="flex items-center justify-center gap-2 rounded-md bg-[#1b4332] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#143326] dark:bg-[#d97757] dark:text-[#121110] min-h-[44px]"
    >
      <MessageSquare class="h-4 w-4" aria-hidden="true" />
      <span>Chat WhatsApp (089625345646)</span>
    </a>
    <div class="grid grid-cols-2 gap-2 text-xs">
      <a
        href="mailto:ihza2karunia@gmail.com"
        class="flex items-center justify-center gap-1.5 rounded-md border border-[#d6cfc2] bg-[#faf8f3] px-3 py-2 text-[#161513] dark:border-[#2e2a26] dark:bg-[#1a1816] dark:text-[#f4f0e8] min-h-[44px]"
      >
        <Mail class="h-3.5 w-3.5" aria-hidden="true" />
        <span>Email</span>
      </a>
      <a
        href="https://www.linkedin.com/in/ihza-fikri-zaki-karunia-89463519b"
        target="_blank"
        rel="noopener noreferrer"
        class="flex items-center justify-center gap-1.5 rounded-md border border-[#d6cfc2] bg-[#faf8f3] px-3 py-2 text-[#161513] dark:border-[#2e2a26] dark:bg-[#1a1816] dark:text-[#f4f0e8] min-h-[44px]"
      >
        <Linkedin class="h-3.5 w-3.5" aria-hidden="true" />
        <span>LinkedIn</span>
      </a>
    </div>
  </div>
</aside>

<script lang="ts">
  import type { Locale, SiteView, ThemeMode } from '../types/portfolio';
  import { cn } from '../lib/utils';
  import { Sun, Moon, Menu, MessageSquare } from 'lucide-svelte';

  interface Props {
    locale: Locale;
    theme: ThemeMode;
    activeView: SiteView;
    onSelectView: (view: SiteView) => void;
    onToggleLocale: () => void;
    onToggleTheme: () => void;
    onOpenDrawer: () => void;
  }

  let {
    locale,
    theme,
    activeView,
    onSelectView,
    onToggleLocale,
    onToggleTheme,
    onOpenDrawer
  }: Props = $props();

  const serviceLinks = [
    { href: '#layanan', label: { id: 'Paket', en: 'Services' } },
    { href: '#karya', label: { id: 'Karya', en: 'Work' } },
    { href: '#alur', label: { id: 'Alur & FAQ', en: 'FAQ' } },
    { href: '#tentang', label: { id: 'Kontak', en: 'Contact' } }
  ];
</script>

<header
  class="sticky top-0 z-40 w-full border-b border-[#d6cfc2] bg-[#f4f0e8]/92 backdrop-blur-md dark:border-[#2e2a26] dark:bg-[#121110]/90 transition-colors"
>
  <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
    <!-- Brand -->
    <a
      href="#top"
      onclick={(e) => {
        e.preventDefault();
        onSelectView('services');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
      class="flex items-baseline font-display text-2xl font-medium tracking-tight text-[#161513] dark:text-[#f4f0e8] hover:text-[#1b4332] dark:hover:text-[#d97757] transition-colors min-h-[44px] py-2"
    >
      <span>ihkaru</span><span class="text-[#9a3412] dark:text-[#d97757]">.</span>
    </a>

    <!-- View Mode Switcher (Clean Typographic Tabs) -->
    <div
      class="hidden sm:flex items-center rounded-md border border-[#d6cfc2] bg-[#ebe5da]/70 p-0.5 dark:border-[#2e2a26] dark:bg-[#1a1816]"
      role="tablist"
      aria-label={locale === 'id' ? 'Mode tampilan portofolio' : 'Portfolio view mode'}
    >
      <button
        type="button"
        role="tab"
        aria-selected={activeView === 'services'}
        onclick={() => onSelectView('services')}
        class={cn(
          'rounded-[4px] px-3.5 py-1.5 text-xs font-medium transition-colors min-h-[36px]',
          activeView === 'services'
            ? 'bg-[#faf8f3] text-[#161513] border border-[#d6cfc2] dark:bg-[#2a2622] dark:text-[#f4f0e8] dark:border-[#3d3731]'
            : 'text-[#524d46] hover:text-[#161513] dark:text-[#a8a29e] dark:hover:text-[#f4f0e8]'
        )}
      >
        {locale === 'id' ? 'Jasa & Demo' : 'Services'}
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={activeView === 'engineering'}
        onclick={() => onSelectView('engineering')}
        class={cn(
          'rounded-[4px] px-3.5 py-1.5 text-xs font-medium transition-colors min-h-[36px]',
          activeView === 'engineering'
            ? 'bg-[#faf8f3] text-[#161513] border border-[#d6cfc2] dark:bg-[#2a2622] dark:text-[#f4f0e8] dark:border-[#3d3731]'
            : 'text-[#524d46] hover:text-[#161513] dark:text-[#a8a29e] dark:hover:text-[#f4f0e8]'
        )}
      >
        Engineering
      </button>
    </div>

    <!-- Section Links (Services view) -->
    {#if activeView === 'services'}
      <nav class="hidden lg:flex items-center gap-1" aria-label="Navigasi utama">
        {#each serviceLinks as item}
          <a
            href={item.href}
            class="rounded-md px-3 py-2 text-sm font-medium text-[#524d46] hover:text-[#161513] hover:bg-[#ebe5da]/60 dark:text-[#a8a29e] dark:hover:text-[#f4f0e8] dark:hover:bg-[#1a1816] transition-colors min-h-[44px] inline-flex items-center"
          >
            {item.label[locale]}
          </a>
        {/each}
      </nav>
    {/if}

    <!-- Action Controls -->
    <div class="flex items-center gap-2">
      <button
        type="button"
        onclick={onToggleTheme}
        class="inline-flex items-center justify-center rounded-md border border-[#d6cfc2] bg-[#faf8f3] p-2 text-[#524d46] hover:border-[#161513] hover:text-[#161513] dark:border-[#2e2a26] dark:bg-[#1a1816] dark:text-[#a8a29e] dark:hover:border-[#f4f0e8] dark:hover:text-[#f4f0e8] transition-colors min-h-[44px] min-w-[44px]"
        aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
        title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
      >
        {#if theme === 'dark'}
          <Sun class="h-4 w-4" aria-hidden="true" />
        {:else}
          <Moon class="h-4 w-4" aria-hidden="true" />
        {/if}
      </button>

      <button
        type="button"
        onclick={onToggleLocale}
        class="hidden sm:inline-flex items-center justify-center rounded-md border border-[#d6cfc2] bg-[#faf8f3] px-2.5 py-2 text-xs font-mono font-medium text-[#161513] hover:border-[#161513] dark:border-[#2e2a26] dark:bg-[#1a1816] dark:text-[#f4f0e8] dark:hover:border-[#f4f0e8] transition-colors min-h-[44px] min-w-[44px]"
        aria-label={locale === 'id' ? 'Ganti ke Bahasa Inggris' : 'Switch to Indonesian'}
      >
        {locale.toUpperCase()}
      </button>

      <a
        href="https://wa.me/6289625345646"
        target="_blank"
        rel="noopener noreferrer"
        class="hidden md:inline-flex items-center gap-2 rounded-md bg-[#1b4332] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#143326] dark:bg-[#d97757] dark:text-[#121110] dark:hover:bg-[#e68767] transition-colors min-h-[44px]"
      >
        <MessageSquare class="h-3.5 w-3.5" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      <button
        type="button"
        onclick={onOpenDrawer}
        class="inline-flex lg:hidden items-center gap-1.5 rounded-md border border-[#d6cfc2] bg-[#faf8f3] px-3 py-2 text-xs font-medium text-[#161513] hover:border-[#161513] dark:border-[#2e2a26] dark:bg-[#1a1816] dark:text-[#f4f0e8] min-h-[44px]"
        aria-label={locale === 'id' ? 'Buka menu navigasi' : 'Open navigation menu'}
      >
        <Menu class="h-4 w-4" aria-hidden="true" />
        <span>Menu</span>
      </button>
    </div>
  </div>
</header>

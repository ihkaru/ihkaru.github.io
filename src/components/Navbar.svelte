<script lang="ts">
  import type { Locale, SiteView, ThemeMode } from '../types/portfolio';
  import { cn } from '../lib/utils';
  import { Sun, Moon, Menu, MessageSquare, Code2, Briefcase } from 'lucide-svelte';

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
  class="sticky top-0 z-40 w-full border-b border-stone-200/90 bg-stone-50/90 backdrop-blur-md dark:border-neutral-800/80 dark:bg-neutral-950/85 transition-colors"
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
      class="flex items-center gap-2 text-base sm:text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors min-h-[44px]"
    >
      <span class="font-mono text-emerald-700 dark:text-emerald-400 font-bold">&gt;</span>
      <span>ihkaru</span>
    </a>

    <!-- View Mode Switcher (Layanan vs Systems Engineering) -->
    <div
      class="hidden sm:flex items-center rounded-lg border border-stone-300 bg-stone-100 p-1 dark:border-neutral-800 dark:bg-neutral-900"
      role="tablist"
      aria-label={locale === 'id' ? 'Mode tampilan portofolio' : 'Portfolio view mode'}
    >
      <button
        type="button"
        role="tab"
        aria-selected={activeView === 'services'}
        onclick={() => onSelectView('services')}
        class={cn(
          'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors min-h-[36px]',
          activeView === 'services'
            ? 'bg-white text-neutral-900 shadow-xs dark:bg-neutral-800 dark:text-white'
            : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'
        )}
      >
        <Briefcase class="h-3.5 w-3.5" aria-hidden="true" />
        <span>{locale === 'id' ? 'Jasa & Demo' : 'Services'}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={activeView === 'engineering'}
        onclick={() => onSelectView('engineering')}
        class={cn(
          'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors min-h-[36px]',
          activeView === 'engineering'
            ? 'bg-white text-neutral-900 shadow-xs dark:bg-neutral-800 dark:text-white'
            : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'
        )}
      >
        <Code2 class="h-3.5 w-3.5" aria-hidden="true" />
        <span>Engineering</span>
      </button>
    </div>

    <!-- Section Links (only when in Services view) -->
    {#if activeView === 'services'}
      <nav class="hidden lg:flex items-center gap-1" aria-label="Navigasi utama">
        {#each serviceLinks as item}
          <a
            href={item.href}
            class="rounded-lg px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-stone-200/70 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-white transition-colors min-h-[44px] inline-flex items-center"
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
        class="inline-flex items-center justify-center rounded-lg border border-stone-300 bg-white p-2 text-neutral-700 hover:border-stone-400 hover:text-neutral-950 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:text-white transition-colors min-h-[44px] min-w-[44px]"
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
        class="hidden sm:inline-flex items-center justify-center rounded-lg border border-stone-300 bg-white px-2.5 py-2 text-xs font-mono font-semibold text-neutral-800 hover:border-stone-400 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-700 transition-colors min-h-[44px] min-w-[44px]"
        aria-label={locale === 'id' ? 'Ganti ke Bahasa Inggris' : 'Switch to Indonesian'}
      >
        {locale.toUpperCase()}
      </button>

      <a
        href="https://wa.me/6289625345646"
        target="_blank"
        rel="noopener noreferrer"
        class="hidden md:inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-500 dark:text-neutral-950 dark:hover:bg-emerald-400 transition-colors min-h-[44px]"
      >
        <MessageSquare class="h-3.5 w-3.5" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      <button
        type="button"
        onclick={onOpenDrawer}
        class="inline-flex lg:hidden items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-neutral-800 hover:border-stone-400 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 min-h-[44px]"
        aria-label={locale === 'id' ? 'Buka menu navigasi' : 'Open navigation menu'}
      >
        <Menu class="h-4 w-4" aria-hidden="true" />
        <span>Menu</span>
      </button>
    </div>
  </div>
</header>

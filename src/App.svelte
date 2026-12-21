<script lang="ts">
  import { onMount } from 'svelte';
  import type { Locale, ProjectItem, SiteView, ThemeMode } from './types/portfolio';
  import type { ChoreographyStatus } from './lib/motion/types';
  import { projects } from './data/projects';
  import Navbar from './components/Navbar.svelte';
  import MobileDrawer from './components/MobileDrawer.svelte';
  import Hero from './components/Hero.svelte';
  import ManualOpsSection from './components/ManualOpsSection.svelte';
  import ServicePackages from './components/ServicePackages.svelte';
  import ShowcaseSection from './components/ShowcaseSection.svelte';
  import WorkflowFaqSection from './components/WorkflowFaqSection.svelte';
  import AboutCompact from './components/AboutCompact.svelte';
  import EngineeringView from './components/EngineeringView.svelte';
  import ProjectModal from './components/ProjectModal.svelte';
  import LiveDemoModal, { type LiveDemoTarget } from './components/LiveDemoModal.svelte';
  import Footer from './components/Footer.svelte';
  import LiveBuildStage from './components/organisms/LiveBuildStage.svelte';
  import BuildReplayDock from './components/organisms/BuildReplayDock.svelte';

  let locale = $state<Locale>('id');
  let theme = $state<ThemeMode>('light');
  let activeView = $state<SiteView>('services');
  let selectedProject = $state<ProjectItem | null>(null);
  let activeLiveDemo = $state<LiveDemoTarget | null>(null);
  let isMobileDrawerOpen = $state(false);
  let motionEnabled = $state(true);
  let replaySignal = $state(0);
  let activeHands = $state(0);

  function handleMotionStatus(status: ChoreographyStatus) {
    activeHands = status.activeHands;
    if (status.reducedMotion && motionEnabled && status.enabled === false) {
      motionEnabled = false;
    }
  }

  function replayBuildAnimation() {
    motionEnabled = true;
    replaySignal += 1;
  }

  function toggleMotionEnabled() {
    motionEnabled = !motionEnabled;
  }

  function toggleLocale() {
    locale = locale === 'id' ? 'en' : 'id';
  }

  function applyTheme(next: ThemeMode) {
    theme = next;
    if (next === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('ihkaru-theme', next);
    } catch {
      // ignore storage failure
    }
  }

  function toggleTheme() {
    applyTheme(theme === 'dark' ? 'light' : 'dark');
  }

  function selectView(view: SiteView) {
    activeView = view;
    selectedProject = null;
    if (view === 'engineering') {
      if (window.location.hash !== '#engineering') {
        history.pushState(null, '', '#engineering');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (window.location.hash === '#engineering' || window.location.hash.startsWith('#project-')) {
      history.pushState(null, '', window.location.pathname);
    }
  }

  function openModal(project: ProjectItem) {
    selectedProject = project;
    if (window.location.hash !== `#project-${project.slug}`) {
      history.pushState(null, '', `#project-${project.slug}`);
    }
  }

  function closeModal() {
    selectedProject = null;
    if (window.location.hash.startsWith('#project-')) {
      history.back();
    }
  }

  function syncFromHash() {
    const hash = window.location.hash;
    if (hash === '#engineering') {
      activeView = 'engineering';
      selectedProject = null;
    } else if (hash.startsWith('#project-')) {
      const slug = hash.replace('#project-', '');
      const found = projects.find((p) => p.slug === slug);
      selectedProject = found ?? null;
    } else {
      selectedProject = null;
      if (hash === '' || hash === '#top' || hash === '#layanan' || hash === '#karya' || hash === '#alur' || hash === '#tentang') {
        activeView = 'services';
      }
    }
  }

  onMount(() => {
    theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
    };
  });
</script>

<div id="top" class="min-h-screen flex flex-col justify-between bg-[#f4f0e8] text-[#161513] dark:bg-[#121110] dark:text-[#f4f0e8]">
  <a
    href="#main-content"
    class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-[#1b4332] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
  >
    {locale === 'id' ? 'Langsung ke konten utama' : 'Skip to main content'}
  </a>

  <Navbar
    {locale}
    {theme}
    {activeView}
    onSelectView={selectView}
    onToggleLocale={toggleLocale}
    onToggleTheme={toggleTheme}
    onOpenDrawer={() => (isMobileDrawerOpen = true)}
  />

  <!-- Mobile Responsive Drawer (md:hidden backdrop overlay) -->
  {#if isMobileDrawerOpen}
    <div
      class="fixed inset-0 z-50 bg-black/60 md:hidden lg:hidden transition-opacity duration-150"
      onclick={(e) => {
        if (e.target === e.currentTarget) isMobileDrawerOpen = false;
      }}
      role="presentation"
    >
      <MobileDrawer
        open={isMobileDrawerOpen}
        {locale}
        {theme}
        {activeView}
        onClose={() => (isMobileDrawerOpen = false)}
        onSelectView={selectView}
        onToggleLocale={toggleLocale}
        onToggleTheme={toggleTheme}
      />
    </div>
  {/if}

  <LiveBuildStage
    viewKey={activeView}
    enabled={motionEnabled}
    {replaySignal}
    onStatusChange={handleMotionStatus}
  >
    <main id="main-content" class="flex-grow">
      {#if activeView === 'services'}
        <Hero {locale} />
        <ManualOpsSection {locale} />
        <ServicePackages {locale} onOpenModal={openModal} />
        <ShowcaseSection
          {locale}
          onOpenModal={openModal}
          onOpenLiveDemo={(demo) => (activeLiveDemo = demo)}
        />
        <WorkflowFaqSection {locale} />
        <AboutCompact {locale} onOpenEngineering={() => selectView('engineering')} />
      {:else}
        <EngineeringView
          {locale}
          onBackToServices={() => selectView('services')}
          onOpenModal={openModal}
        />
      {/if}
    </main>
  </LiveBuildStage>

  <Footer {locale} {activeView} onSelectView={selectView} />

  <BuildReplayDock
    {locale}
    enabled={motionEnabled}
    {activeHands}
    onReplay={replayBuildAnimation}
    onToggleEnabled={toggleMotionEnabled}
  />

  <ProjectModal project={selectedProject} {locale} onClose={closeModal} />
  <LiveDemoModal demo={activeLiveDemo} {locale} onClose={() => (activeLiveDemo = null)} />
</div>

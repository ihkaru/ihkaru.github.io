<script lang="ts">
  import { onMount } from 'svelte';
  import {
    ArrowLeft,
    Calendar,
    Check,
    Clock,
    Copy,
    MessageSquare,
    Moon,
    Search,
    Sun,
    Trash2
  } from 'lucide-svelte';
  import type { ThemeMode } from '../../types/portfolio';
  import type { PresetId, SavedBooking } from './lib/types';
  import { parsePresetId, PRESET_ORDER, VERTICAL_PRESETS } from './lib/presets';
  import {
    buildWhatsAppText,
    buildWhatsAppUrl,
    createSeedBookings,
    filterServices,
    formatDuration,
    formatRupiah,
    getCategories,
    getUpcomingDates,
    isSlotOccupied,
    loadBookings,
    nextBookingStatus,
    saveBookings,
    summarizeSelected,
    validateDraft
  } from './lib/booking';

  const dates = getUpcomingDates(7);
  let theme = $state<ThemeMode>('light');
  let presetId = $state<PresetId>('klinik');
  let activeCategory = $state('Semua');
  let searchQuery = $state('');
  let selectedServiceIds = $state<string[]>(['kl-konsul']);
  let selectedDate = $state(dates[0]?.iso ?? '');
  let selectedSlot = $state('09:00');
  let customerName = $state('');
  let customerPhone = $state('');
  let notes = $state('');
  let bookings = $state<SavedBooking[]>([]);
  let formError = $state('');
  let copied = $state(false);
  let submittedMsg = $state('');

  const preset = $derived(VERTICAL_PRESETS[presetId]);
  const categories = $derived(getCategories(preset.services));
  const filteredServices = $derived(filterServices(preset.services, activeCategory, searchQuery));
  const summary = $derived(summarizeSelected(preset.services, selectedServiceIds));
  const presetBookings = $derived(bookings.filter((b) => b.presetId === presetId));
  const draft = $derived({
    presetId,
    serviceIds: selectedServiceIds,
    dateIso: selectedDate,
    slot: selectedSlot,
    customerName,
    customerPhone,
    notes
  });
  const waPreviewText = $derived(buildWhatsAppText(preset, draft));

  function applyTheme(next: ThemeMode) {
    theme = next;
    document.documentElement.classList.toggle('dark', next === 'dark');
    try {
      localStorage.setItem('ihkaru-theme', next);
    } catch {
      // ignore storage errors
    }
  }

  function selectPreset(next: PresetId) {
    presetId = next;
    activeCategory = 'Semua';
    searchQuery = '';
    const firstService = VERTICAL_PRESETS[next].services[0];
    selectedServiceIds = firstService ? [firstService.id] : [];
    const firstOpen = VERTICAL_PRESETS[next].slots.find(
      (s) => !isSlotOccupied(bookings, next, selectedDate, s)
    );
    selectedSlot = firstOpen ?? VERTICAL_PRESETS[next].slots[0] ?? '';
    formError = '';
    submittedMsg = '';
    const url = new URL(window.location.href);
    url.searchParams.set('preset', next);
    history.replaceState(null, '', url.toString());
  }

  function toggleService(id: string) {
    if (selectedServiceIds.includes(id)) {
      selectedServiceIds = selectedServiceIds.filter((s) => s !== id);
    } else {
      selectedServiceIds = [...selectedServiceIds, id];
    }
    formError = '';
    submittedMsg = '';
  }

  function handleDateChange(iso: string) {
    selectedDate = iso;
    if (isSlotOccupied(bookings, presetId, iso, selectedSlot)) {
      const free = preset.slots.find((s) => !isSlotOccupied(bookings, presetId, iso, s));
      selectedSlot = free ?? '';
    }
  }

  async function copyPreview() {
    try {
      await navigator.clipboard.writeText(waPreviewText);
      copied = true;
      setTimeout(() => (copied = false), 1800);
    } catch {
      // ignore clipboard errors
    }
  }

  function handleSubmit() {
    const err = validateDraft(draft);
    if (err) {
      formError = err;
      return;
    }
    if (isSlotOccupied(bookings, presetId, selectedDate, selectedSlot)) {
      formError = 'Slot ini sudah terisi pada tanggal tersebut. Pilih jam lain.';
      return;
    }

    const record: SavedBooking = {
      id: `bk-${Date.now()}`,
      presetId,
      businessName: preset.businessName,
      serviceNames: summary.items.map((s) => s.name),
      totalPrice: summary.totalPrice,
      totalMinutes: summary.totalMinutes,
      dateIso: selectedDate,
      slot: selectedSlot,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      notes: notes.trim(),
      status: 'Menunggu',
      createdAt: new Date().toISOString().slice(0, 10)
    };

    bookings = [record, ...bookings];
    saveBookings(bookings);
    formError = '';
    submittedMsg = `Jadwal ${record.customerName} (${record.dateIso} ${record.slot} WIB) disimpan ke antrean lokal.`;

    const waUrl = buildWhatsAppUrl(preset.whatsappNumber, waPreviewText);
    const openNext = preset.slots.find((s) => !isSlotOccupied(bookings, presetId, selectedDate, s));
    selectedSlot = openNext ?? '';

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  function cycleStatus(id: string) {
    bookings = bookings.map((b) =>
      b.id === id ? { ...b, status: nextBookingStatus(b.status) } : b
    );
    saveBookings(bookings);
  }

  function removeBooking(id: string) {
    bookings = bookings.filter((b) => b.id !== id);
    saveBookings(bookings);
  }

  onMount(() => {
    theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    const stored = loadBookings();
    if (stored.length > 0) {
      bookings = stored;
    } else {
      bookings = createSeedBookings(dates[0]?.iso ?? '');
      saveBookings(bookings);
    }

    const params = new URLSearchParams(window.location.search);
    const initial = parsePresetId(params.get('preset'));
    presetId = initial;
    const firstService = VERTICAL_PRESETS[initial].services[0];
    selectedServiceIds = firstService ? [firstService.id] : [];
    const free = VERTICAL_PRESETS[initial].slots.find(
      (s) => !isSlotOccupied(bookings, initial, selectedDate, s)
    );
    selectedSlot = free ?? VERTICAL_PRESETS[initial].slots[0] ?? '';
  });
</script>

<div class="min-h-screen bg-[#f4f0e8] text-[#161513] dark:bg-[#121110] dark:text-[#f4f0e8]">
  <!-- Top Bar -->
  <header class="sticky top-0 z-30 border-b border-[#d6cfc2] bg-[#f4f0e8]/95 backdrop-blur-md dark:border-[#2e2a26] dark:bg-[#121110]/92">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
      <div class="flex items-center gap-3 min-w-0">
        <a
          href="/"
          class="inline-flex items-center gap-1.5 rounded-md border border-[#d6cfc2] bg-[#faf8f3] px-3 py-2 text-xs font-mono text-[#161513] hover:border-[#1b4332] dark:border-[#2e2a26] dark:bg-[#1a1816] dark:text-[#f4f0e8] min-h-[44px] shrink-0"
        >
          <ArrowLeft class="h-3.5 w-3.5" aria-hidden="true" />
          <span class="hidden sm:inline">ihkaru.</span>
        </a>

        <div class="hidden sm:block min-w-0">
          <div class="font-display text-lg font-medium truncate leading-tight">
            {preset.businessName}
          </div>
          <div class="font-mono text-[11px] text-[#524d46] dark:text-[#a8a29e] truncate">
            {preset.sectorLabel}
          </div>
        </div>
      </div>

      <div class="flex items-center gap-2 shrink-0">
        <div
          class="flex items-center rounded-md border border-[#d6cfc2] bg-[#ebe5da]/70 p-0.5 dark:border-[#2e2a26] dark:bg-[#1a1816]"
          role="tablist"
          aria-label="Pilih contoh bidang usaha"
        >
          {#each PRESET_ORDER as id}
            <button
              type="button"
              role="tab"
              aria-selected={presetId === id}
              onclick={() => selectPreset(id)}
              class={`rounded-[4px] px-2.5 sm:px-3 py-1.5 text-xs font-mono font-medium transition-colors min-h-[36px] ${
                presetId === id
                  ? 'bg-[#faf8f3] text-[#161513] border border-[#d6cfc2] dark:bg-[#2a2622] dark:text-[#f4f0e8] dark:border-[#3d3731]'
                  : 'text-[#524d46] hover:text-[#161513] dark:text-[#a8a29e]'
              }`}
            >
              {VERTICAL_PRESETS[id].shortLabel}
            </button>
          {/each}
        </div>

        <button
          type="button"
          onclick={() => applyTheme(theme === 'dark' ? 'light' : 'dark')}
          class="inline-flex items-center justify-center rounded-md border border-[#d6cfc2] bg-[#faf8f3] p-2 text-[#524d46] hover:text-[#161513] dark:border-[#2e2a26] dark:bg-[#1a1816] dark:text-[#a8a29e] min-h-[44px] min-w-[44px]"
          aria-label="Ubah tema"
        >
          {#if theme === 'dark'}
            <Sun class="h-4 w-4" aria-hidden="true" />
          {:else}
            <Moon class="h-4 w-4" aria-hidden="true" />
          {/if}
        </button>
      </div>
    </div>
  </header>

  <main class="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12 space-y-12">
    <!-- Compact Intro -->
    <div class="space-y-2 border-b border-[#d6cfc2] pb-6 dark:border-[#2e2a26]">
      <div class="flex flex-wrap items-center gap-3 font-mono text-xs text-[#9a3412] dark:text-[#d97757]">
        <span>BookingKu / Demo Live Rp 0 Hosting</span>
        <span class="text-[#524d46] dark:text-[#a8a29e]">{preset.addressNote}</span>
      </div>
      <h1 class="font-display text-3xl sm:text-4xl font-medium tracking-tight leading-tight">
        {preset.businessName}
      </h1>
      <p class="text-sm sm:text-base text-[#524d46] dark:text-[#a8a29e] font-reading max-w-2xl">
        {preset.tagline}
      </p>
      <p class="inline-flex items-center gap-1.5 font-mono text-xs text-[#524d46] dark:text-[#a8a29e] pt-1">
        <Clock class="h-3.5 w-3.5 text-[#1b4332] dark:text-[#d97757]" aria-hidden="true" />
        <span>{preset.openHours}</span>
      </p>
    </div>

    <!-- Main 2-Column Booking Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <!-- Left: Search, Categories & Service Catalog -->
      <section class="lg:col-span-7 space-y-5">
        <div class="flex flex-col sm:flex-row gap-3">
          <label class="relative flex-1">
            <span class="sr-only">Cari layanan</span>
            <Search class="pointer-events-none h-4 w-4 text-[#524d46] dark:text-[#a8a29e] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              bind:value={searchQuery}
              placeholder="Cari layanan atau perawatan..."
              class="w-full rounded-md border border-[#d6cfc2] bg-[#faf8f3] pl-9 pr-3 py-2.5 text-sm text-[#161513] placeholder:text-[#78716c] focus:border-[#1b4332] focus:outline-none dark:border-[#2e2a26] dark:bg-[#1a1816] dark:text-[#f4f0e8] min-h-[44px]"
            />
          </label>
        </div>

        <div class="flex flex-wrap gap-1.5" role="group" aria-label="Filter kategori layanan">
          {#each categories as cat}
            <button
              type="button"
              onclick={() => (activeCategory = cat)}
              class={`rounded-md border px-3 py-2 font-mono text-xs font-medium transition-colors min-h-[44px] ${
                activeCategory === cat
                  ? 'border-[#1b4332] bg-[#1b4332] text-white dark:border-[#d97757] dark:bg-[#d97757] dark:text-[#121110]'
                  : 'border-[#c7bfb0] bg-[#faf8f3] text-[#524d46] hover:text-[#161513] dark:border-[#332f2a] dark:bg-[#1a1816] dark:text-[#a8a29e]'
              }`}
            >
              {cat}
            </button>
          {/each}
        </div>

        <div class="divide-y divide-[#d6cfc2] border-y border-[#d6cfc2] dark:divide-[#2e2a26] dark:border-[#2e2a26]">
          {#each filteredServices as item (item.id)}
            {@const isSelected = selectedServiceIds.includes(item.id)}
            <button
              type="button"
              onclick={() => toggleService(item.id)}
              aria-pressed={isSelected}
              class={`w-full text-left py-4 px-3 rounded-sm flex items-start justify-between gap-4 transition-colors min-h-[44px] ${
                isSelected
                  ? 'bg-[#1b4332]/8 dark:bg-[#d97757]/12'
                  : 'hover:bg-[#ebe5da]/50 dark:hover:bg-[#1a1816]'
              }`}
            >
              <div class="space-y-1 min-w-0">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="font-medium text-sm sm:text-base text-[#161513] dark:text-[#f4f0e8]">
                    {item.name}
                  </span>
                  <span class="font-mono text-[11px] text-[#524d46] dark:text-[#a8a29e]">
                    {item.category}
                  </span>
                </div>
                <p class="text-xs sm:text-sm text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed">
                  {item.description}
                </p>
                <div class="font-mono text-xs text-[#9a3412] dark:text-[#d97757] pt-0.5">
                  {formatRupiah(item.price)} / {formatDuration(item.durationMin)}
                </div>
              </div>

              <span
                class={`mt-1 h-6 w-6 rounded-sm border flex items-center justify-center shrink-0 ${
                  isSelected
                    ? 'border-[#1b4332] bg-[#1b4332] text-white dark:border-[#d97757] dark:bg-[#d97757] dark:text-[#121110]'
                    : 'border-[#c7bfb0] bg-[#faf8f3] dark:border-[#3d3731] dark:bg-[#1a1816]'
                }`}
                aria-hidden="true"
              >
                {#if isSelected}
                  <Check class="h-3.5 w-3.5" />
                {/if}
              </span>
            </button>
          {/each}

          {#if filteredServices.length === 0}
            <p class="py-8 text-center text-sm text-[#524d46] dark:text-[#a8a29e]">
              Tidak ada layanan yang cocok dengan pencarian Anda.
            </p>
          {/if}
        </div>
      </section>

      <!-- Right: Schedule & WA Formatter -->
      <aside class="lg:col-span-5 rounded-md border border-[#d6cfc2] bg-[#faf8f3] p-5 sm:p-6 space-y-5 dark:border-[#2e2a26] dark:bg-[#1a1816]">
        <div class="flex items-center justify-between gap-2 border-b border-[#d6cfc2] pb-3 dark:border-[#2e2a26]">
          <h2 class="font-display text-xl font-medium">Ringkasan Jadwal</h2>
          <span class="font-mono text-xs text-[#9a3412] dark:text-[#d97757] font-semibold">
            {summary.items.length} item / {formatRupiah(summary.totalPrice)}
          </span>
        </div>

        <!-- Date picker pills -->
        <div class="space-y-2">
          <div class="inline-flex items-center gap-1.5 font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">
            <Calendar class="h-3.5 w-3.5" aria-hidden="true" />
            <span>Pilih Tanggal</span>
          </div>
          <div class="grid grid-cols-4 gap-1.5">
            {#each dates.slice(0, 4) as d}
              <button
                type="button"
                onclick={() => handleDateChange(d.iso)}
                class={`rounded-sm border px-2 py-2 text-center transition-colors min-h-[44px] ${
                  selectedDate === d.iso
                    ? 'border-[#1b4332] bg-[#1b4332] text-white dark:border-[#d97757] dark:bg-[#d97757] dark:text-[#121110]'
                    : 'border-[#d6cfc2] bg-[#f4f0e8] text-[#161513] hover:border-[#1b4332] dark:border-[#2e2a26] dark:bg-[#121110] dark:text-[#f4f0e8]'
                }`}
              >
                <div class="text-[10px] font-mono opacity-85">{d.day}</div>
                <div class="text-xs font-semibold">{d.label}</div>
              </button>
            {/each}
          </div>
        </div>

        <!-- Slot picker -->
        <div class="space-y-2">
          <div class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">
            {preset.slotLabel} (slot terisi otomatis terkunci)
          </div>
          <div class="grid grid-cols-4 gap-1.5">
            {#each preset.slots as slot}
              {@const taken = isSlotOccupied(bookings, presetId, selectedDate, slot)}
              <button
                type="button"
                disabled={taken}
                onclick={() => (selectedSlot = slot)}
                class={`rounded-sm border px-2 py-2 font-mono text-xs font-medium transition-colors min-h-[44px] ${
                  taken
                    ? 'border-[#d6cfc2] bg-[#ebe5da]/60 text-[#78716c] line-through dark:border-[#26231f] dark:bg-[#121110]/50'
                    : selectedSlot === slot
                      ? 'border-[#1b4332] bg-[#1b4332] text-white dark:border-[#d97757] dark:bg-[#d97757] dark:text-[#121110]'
                      : 'border-[#d6cfc2] bg-[#f4f0e8] text-[#161513] hover:border-[#1b4332] dark:border-[#2e2a26] dark:bg-[#121110] dark:text-[#f4f0e8]'
                }`}
              >
                {slot}
              </button>
            {/each}
          </div>
        </div>

        <!-- Customer info -->
        <div class="space-y-3">
          <label class="block space-y-1">
            <span class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">{preset.customerLabel}</span>
            <input
              type="text"
              bind:value={customerName}
              placeholder="Contoh: Nadia Putri"
              class="w-full rounded-sm border border-[#d6cfc2] bg-[#f4f0e8] px-3 py-2.5 text-sm focus:border-[#1b4332] focus:outline-none dark:border-[#2e2a26] dark:bg-[#121110] min-h-[44px]"
            />
          </label>
          <label class="block space-y-1">
            <span class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">Nomor WhatsApp</span>
            <input
              type="tel"
              bind:value={customerPhone}
              placeholder="08xxxxxxxxxx"
              class="w-full rounded-sm border border-[#d6cfc2] bg-[#f4f0e8] px-3 py-2.5 text-sm focus:border-[#1b4332] focus:outline-none dark:border-[#2e2a26] dark:bg-[#121110] min-h-[44px]"
            />
          </label>
          <label class="block space-y-1">
            <span class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">Catatan (opsional)</span>
            <textarea
              bind:value={notes}
              rows="2"
              placeholder={preset.notePlaceholder}
              class="w-full rounded-sm border border-[#d6cfc2] bg-[#f4f0e8] px-3 py-2 text-sm focus:border-[#1b4332] focus:outline-none dark:border-[#2e2a26] dark:bg-[#121110]"
            ></textarea>
          </label>
        </div>

        {#if formError}
          <p class="text-xs font-medium text-[#9a3412] dark:text-[#f27e66]" role="alert">{formError}</p>
        {/if}
        {#if submittedMsg}
          <p class="text-xs font-medium text-[#1b4332] dark:text-[#8fcb7a]" role="status">{submittedMsg}</p>
        {/if}

        <div class="space-y-2">
          <button
            type="button"
            onclick={handleSubmit}
            class="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#1b4332] px-4 py-3 text-sm font-semibold text-white hover:bg-[#143326] dark:bg-[#d97757] dark:text-[#121110] dark:hover:bg-[#e68767] transition-colors min-h-[44px]"
          >
            <MessageSquare class="h-4 w-4" aria-hidden="true" />
            <span>Simpan Slot & Kirim WhatsApp</span>
          </button>

          <button
            type="button"
            onclick={copyPreview}
            class="w-full inline-flex items-center justify-center gap-2 rounded-md border border-[#c7bfb0] bg-[#f4f0e8] px-4 py-2.5 font-mono text-xs font-medium text-[#161513] hover:border-[#1b4332] dark:border-[#332f2a] dark:bg-[#121110] dark:text-[#f4f0e8] min-h-[44px]"
          >
            <Copy class="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copied ? 'Pesan Disalin' : 'Salin Format Pesan WA'}</span>
          </button>
        </div>

        <pre class="rounded-sm border border-[#d6cfc2] bg-[#f4f0e8] p-3 text-[11px] leading-relaxed text-[#524d46] whitespace-pre-wrap font-code dark:border-[#2e2a26] dark:bg-[#121110] dark:text-[#a8a29e]">{waPreviewText}</pre>
      </aside>
    </div>

    <!-- Bottom: Admin Queue Preview (Local Browser State) -->
    <section class="space-y-4 pt-6 border-t border-[#d6cfc2] dark:border-[#2e2a26]">
      <div class="flex flex-wrap items-baseline justify-between gap-2">
        <div class="space-y-1">
          <div class="font-mono text-xs text-[#9a3412] dark:text-[#d97757]">
            Sisi Admin / Antrean Lokal Browser
          </div>
          <h2 class="font-display text-2xl font-medium">
            Jadwal Masuk ({presetBookings.length})
          </h2>
        </div>
        <span class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">
          Tersimpan di localStorage HP/laptop Anda
        </span>
      </div>

      {#if presetBookings.length === 0}
        <p class="py-6 text-sm text-[#524d46] dark:text-[#a8a29e] border-y border-[#d6cfc2] dark:border-[#2e2a26]">
          Belum ada jadwal tersimpan untuk preset {preset.shortLabel}. Coba kirim reservasi di atas untuk melihat slot terkunci otomatis.
        </p>
      {:else}
        <div class="divide-y divide-[#d6cfc2] border-y border-[#d6cfc2] dark:divide-[#2e2a26] dark:border-[#2e2a26]">
          {#each presetBookings as row (row.id)}
            <div class="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="space-y-1 min-w-0">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="font-medium text-sm">{row.customerName}</span>
                  <span class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">
                    {row.dateIso} / {row.slot} WIB
                  </span>
                </div>
                <div class="text-xs text-[#524d46] dark:text-[#a8a29e]">
                  {row.serviceNames.join(', ')} / {formatRupiah(row.totalPrice)}
                </div>
              </div>

              <div class="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onclick={() => cycleStatus(row.id)}
                  class="rounded-sm border border-[#c7bfb0] bg-[#faf8f3] px-3 py-2 font-mono text-xs font-medium text-[#1b4332] hover:border-[#1b4332] dark:border-[#332f2a] dark:bg-[#1a1816] dark:text-[#d97757] min-h-[44px]"
                >
                  {row.status}
                </button>
                <button
                  type="button"
                  onclick={() => removeBooking(row.id)}
                  aria-label={`Hapus jadwal ${row.customerName}`}
                  class="inline-flex items-center justify-center rounded-sm border border-[#c7bfb0] bg-[#faf8f3] p-2 text-[#524d46] hover:text-[#9a3412] hover:border-[#9a3412] dark:border-[#332f2a] dark:bg-[#1a1816] dark:text-[#a8a29e] min-h-[44px] min-w-[44px]"
                >
                  <Trash2 class="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          {/each}
        </div>
      {/if}
    </section>
  </main>
</div>

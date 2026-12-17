<script lang="ts">
  import { Upload, ShieldCheck } from 'lucide-svelte';

  interface Props {
    onFileSelected: (file: File) => void;
    onLoadSample: (sample: 'kopi' | 'toko') => void;
  }

  let { onFileSelected, onLoadSample }: Props = $props();
  let isDragging = $state(false);

  function handleInputChange(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    if (file) onFileSelected(file);
    input.value = '';
  }

  function handleDrop(e: DragEvent) {
    e.preventDefault();
    isDragging = false;
    const file = e.dataTransfer?.files?.[0];
    if (file) onFileSelected(file);
  }
</script>

<section class="py-10 sm:py-14">
  <div class="mx-auto max-w-4xl px-4 sm:px-6 space-y-8">
    <div class="space-y-4">
      <div class="font-mono text-xs text-[#9a3412] dark:text-[#d97757] font-medium">
        Tool Gratis di Browser / 100% Lokal
      </div>
      <h1 class="font-display text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-[#161513] dark:text-[#f4f0e8] leading-[1.1]">
        Rapikan rekap Excel &amp; CSV Anda menjadi laporan PDF yang
        <em class="italic text-[#9a3412] dark:text-[#d97757]">siap kirim</em>.
      </h1>
      <p class="text-base sm:text-lg text-[#524d46] dark:text-[#a8a29e] font-reading leading-relaxed max-w-2xl">
        Drop file ekspor kasir, Shopee/Tokopedia, atau catatan penjualan Anda. Sistem langsung menghapus duplikat, menghitung omzet per produk, lalu menyiapkan ringkasan WhatsApp dan PDF A4.
      </p>
    </div>

    <!-- Tactile Dropzone -->
    <div
      ondragover={(e) => {
        e.preventDefault();
        isDragging = true;
      }}
      ondragleave={() => (isDragging = false)}
      ondrop={handleDrop}
      role="region"
      aria-label="Area unggah file Excel atau CSV"
      class={`rounded-md border-2 border-dashed p-6 sm:p-10 text-center transition-colors ${
        isDragging
          ? 'border-[#1b4332] bg-[#1b4332]/8 dark:border-[#d97757] dark:bg-[#d97757]/10'
          : 'border-[#c7bfb0] bg-[#faf8f3] dark:border-[#332f2a] dark:bg-[#1a1816]'
      }`}
    >
      <div class="mx-auto max-w-md space-y-4">
        <Upload class="mx-auto h-7 w-7 text-[#1b4332] dark:text-[#d97757]" aria-hidden="true" />
        <div class="space-y-1">
          <p class="text-base font-semibold text-[#161513] dark:text-[#f4f0e8]">
            Pilih file .csv atau .xlsx dari perangkat Anda
          </p>
          <p class="text-xs text-[#524d46] dark:text-[#a8a29e]">
            Mendukung pemisah koma, titik koma (;), tab, dan format angka Rupiah (maks 15 MB).
          </p>
        </div>

        <div>
          <label
            for="rekap-file-input"
            class="inline-flex items-center justify-center rounded-md bg-[#1b4332] px-5 py-3 text-sm font-semibold text-white hover:bg-[#143326] dark:bg-[#d97757] dark:text-[#121110] dark:hover:bg-[#e68767] transition-colors min-h-[44px] cursor-pointer"
          >
            Pilih File Excel / CSV
          </label>
          <input
            id="rekap-file-input"
            type="file"
            accept=".csv,.xlsx,.tsv,.txt"
            onchange={handleInputChange}
            class="sr-only"
          />
        </div>

        <div class="flex items-center justify-center gap-1.5 text-xs text-[#524d46] dark:text-[#a8a29e] pt-1">
          <ShieldCheck class="h-4 w-4 text-[#1b4332] dark:text-[#d97757] shrink-0" aria-hidden="true" />
          <span>File tidak pernah dikirim ke server. Semua hitungan berjalan lokal di browser Anda.</span>
        </div>
      </div>
    </div>

    <!-- 1-Click Sample Triggers -->
    <div class="border-t border-[#d6cfc2] dark:border-[#2e2a26] pt-6 space-y-3">
      <div class="font-mono text-xs text-[#524d46] dark:text-[#a8a29e]">
        Belum pegang file? Coba langsung dengan data contoh (berisi duplikat &amp; baris kotor):
      </div>
      <div class="flex flex-wrap gap-3">
        <button
          type="button"
          onclick={() => onLoadSample('kopi')}
          class="inline-flex items-center rounded-md border border-[#c7bfb0] bg-[#faf8f3] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#161513] hover:border-[#1b4332] dark:border-[#332f2a] dark:bg-[#1a1816] dark:text-[#f4f0e8] min-h-[44px]"
        >
          Coba Data: Kedai Kopi Senja (48 baris)
        </button>
        <button
          type="button"
          onclick={() => onLoadSample('toko')}
          class="inline-flex items-center rounded-md border border-[#c7bfb0] bg-[#faf8f3] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#161513] hover:border-[#1b4332] dark:border-[#332f2a] dark:bg-[#1a1816] dark:text-[#f4f0e8] min-h-[44px]"
        >
          Coba Data: Toko Kain &amp; Craft (22 baris + Batal)
        </button>
      </div>
    </div>
  </div>
</section>

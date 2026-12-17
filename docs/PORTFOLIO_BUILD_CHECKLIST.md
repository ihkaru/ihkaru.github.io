# Checklist Pembangunan Karya & Demo `ihkaru.github.io`

Dokumen ini mencatat daftar karya yang sudah layak, placeholder yang sengaja disiapkan di halaman utama, serta tugas konkret yang perlu diselesaikan agar portofolio siap penuh untuk promosi jasa di **Threads**.

---

## Prioritas 1: Lead Magnet & Demo Jualan Langsung (Wajib untuk Threads)

### 1. `demo-booking-umkm` -> `ihkaru.github.io/demos/booking-umkm/`
- **Tujuan**: Menutup kebutuhan bukti nyata untuk paket *Web Profil, Katalog & Booking WhatsApp*.
- **Yang harus dibangun**:
  - [ ] Pilih 1 niche fiktif spesifik (rekomendasi: **Klinik Gigi** atau **Barbershop Lokal**).
  - [ ] Buat daftar layanan + harga transparan + filter kategori sederhana.
  - [ ] Tambahkan pemilih tanggal/jam dan form singkat yang menghasilkan pesan WhatsApp terformat rapi (`https://wa.me/...`).
  - [ ] Deploy statis dan catat skor loading nyata sebelum memajangnya.

### 2. `rekap-cepat` -> `ihkaru.github.io/tools/rekap-csv/` (SELESAI)
- **Tujuan**: Senjata *build-in-public* & lead magnet gratis di Threads untuk menarik pemilik UMKM, admin, dan freelancer.
- **Status Implementasi**:
  - [x] Parser CSV/Excel 100% client-side (`PapaParse` + `read-excel-file` MIT) + 2 dataset contoh instan (`?sample=kopi`, `?sample=toko`).
  - [x] Pembersihan otomatis duplikat, baris kosong, baris `TOTAL`, status `Dibatalkan`, serta normalisasi nama item.
  - [x] Grafik interaktif SVG + ekspor PDF A4 (`jsPDF` lazy-loaded), CSV bersih (UTF-8 BOM), dan salin/kirim ringkasan WhatsApp.
  - [x] Terpasang live di portofolio utama dan terhubung ke Paket `01.2`.

---

## Prioritas 2: Pembersihan Bukti Karya Produksi yang Sudah Ada

### 3. `aina` (Asisten WhatsApp & Otomasi Laporan)
- **Kenapa screenshot lama dihapus**: Screenshot sebelumnya memakai data survei instansi dengan puluhan kotak blur sensor.
- **Yang harus disiapkan**:
  - [ ] Buat 1 skenario bisnis fiktif bersih (misal: *Kedai Kopi / Jasa Laundry*).
  - [ ] Rekam video layar **25-30 detik** (kirim chat WA -> hasil Google Sheet 3 tab + PDF Typst) tanpa satu pun sensor blur.
  - [ ] Siapkan 1 tautan Google Sheet demo *view-only* agar pengunjung bisa membukanya langsung.
  - [ ] Jadikan video 30 detik ini sebagai *pinned post* promosi di Threads.

### 4. `cerdas` (Aplikasi Form Lapangan Offline)
- **Kenapa screenshot lama dihapus**: Screenshot sebelumnya berisi data tes acak (`23123123123412`, alamat `Belakang`, luas `3 m2`).
- **Yang harus disiapkan**:
  - [ ] Buat 1 skema form bisnis nyata (contoh: *Form Inspeksi Outlet / Kunjungan Sales*).
  - [ ] Ambil 3 screenshot utuh: Form Android (foto + GPS), Visual Form Builder, dan Tabel Rekap / Ekspor Excel.

---

## Prioritas 3: Adaptasi Aset Lokal & Demo Tambahan

### 5. `demo-e-arsip` -> `ihkaru.github.io/demos/e-arsip/`
- **Aset lokal yang sudah ada**: proyek `surat-sekolah` (IndexedDB Dexie offline-first, cetak disposisi A4, ekspor XLSX, grafik).
- **Yang harus disiapkan**:
  - [ ] Duplikasi/adaptasi ke repositori atau subpath statis publik.
  - [ ] Isi 15 data contoh realistis milik instansi fiktif (contoh: *SDN Harapan Nusantara*).
  - [ ] Uji cetak A4 dan ekspor Excel di HP/desktop, lalu tautkan sebagai demo live.

### 6. `demo-flashlearn` -> `ihkaru.github.io/demos/flashlearn/`
- **Kenapa screenshot lama dihapus**: Halaman depan menampilkan *"0 tersedia - Belum ada workspace publik yang diterbitkan"*.
- **Yang harus disiapkan**:
  - [ ] Isi minimal 2 workspace publik nyata (contoh: *Onboarding Admin UMKM* dan *Dasar Excel Operasional*).
  - [ ] Sediakan tombol 1 klik *"Coba Tanpa Login"* agar pengunjung bisa langsung merasakan kuis & kartu 3D active-recall.

---

## Prioritas 4: Kelengkapan Showcase `#engineering`

### 7. `lumis` & `propylon`
- **Yang harus disiapkan**:
  - [ ] `lumis`: Ambil screenshot ruang chat aktif (bukan halaman login) + catat benchmark RSS memory nyata container.
  - [ ] `propylon`: Tambahkan screenshot/diagram topologi MCP & log hasil `cargo nextest` (189 passed) tanpa mengekspos domain internal.

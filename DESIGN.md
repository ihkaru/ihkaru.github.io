# Design Direction Contract: `ihkaru.github.io`

> **Prinsip Dasar**: Dirancang untuk konversi klien layanan di Threads dan pembuktian teknis bagi rekruter, bebas dari klise AI (*anti-slop*), berwibawa, dan berbasis bukti nyata (*evidence-first*).

---

## 1. Struktur Dual-Mode
1. **Mode Default (`/` | Services & Demo)**:
   - Ditujukan untuk pemilik UMKM, freelancer, admin kantor, dan tim bisnis dari Threads.
   - Menggunakan tema **Warm Editorial Light** (`stone-50` canvas, `white` surface, `emerald-700` primary CTA) agar ramah dibaca di HP pada siang hari, dengan toggle ke Dark Mode (`neutral-950`).
   - Bahasa lugas berorientasi hasil (tanpa jargon teknis yang tidak perlu).
2. **Mode Engineering (`#engineering`)**:
   - Ditujukan untuk rekruter, CTO, dan sesama engineer.
   - Menampilkan 5 karya arsitektural terkurasi (`Research Bench`, `Aina`, `Cerdas`, `Lumis`, `Propylon Gateway`) beserta metrik terukur dan tautan repositori.

---

## 2. Palet Warna & Kontras (WCAG AA Verified)
- **Light Mode (Default)**:
  - Canvas: `stone-50` (`#fafaf9`), Surface: `white` (`#ffffff`), Border: `stone-200` (`#e7e5e4`)
  - Text Primary: `neutral-900` (`#171717`, rasio > 17:1), Text Secondary: `neutral-600` (`#525252`, rasio > 7.4:1)
  - Primary Accent: `emerald-700` (`#047857`, rasio putih > 5.4:1)
  - Placeholder / Scheduled Accent: `amber-900` di atas `amber-50`
- **Dark Mode (Opsional via Toggle)**:
  - Canvas: `neutral-950` (`#0a0a0a`), Surface: `neutral-900` (`#171717`), Border: `neutral-800` (`#262626`)
  - Text Primary: `neutral-100` (`#f5f5f5`), Text Secondary: `neutral-400` (`#a3a3a3`)
  - Primary Accent: `emerald-400` / `emerald-500`

---

## 3. Tipografi
- **Google Sans**: Judul halaman, nama paket, navigasi, dan tombol.
- **Google Sans Text**: Paragraf narasi, deskripsi masalah, dan jawaban FAQ.
- **Space Mono**: Harga, badge status, angka langkah, metrik teknis, dan tag teknologi.

---

## 4. Dials Liveliness
- **ENERGY 2**: Tenang, editorial, langsung pada tawaran nilai.
- **RHYTHM 3**: Komposisi tiap bagian bervariasi secara nyata (Asymmetric 2-band pricing -> Spotlight -> 2-col preparing cards -> Border-divided planned demo list -> 5/7 Workflow + FAQ split).
- **MOTION 1**: Transisi hover dan buka/tutup drawer atau accordion berbasis `transform`/`opacity` (`<= 150ms`), tanpa animasi berulang tanpa henti.

---

## 5. Kontrak Kualitas & Privasi
- **Zero Em-Dash**: Tidak memakai karakter em dash dalam teks UI.
- **Zero Institutional Leak**: Tidak mencantumkan aplikasi internal dinas, domain internal, atau screenshot penuh kotak blur.
- **Honest Placeholders**: Karya atau demo yang belum tayang ditampilkan sebagai placeholder jujur berstatus `Segera Hadir` lengkap dengan checklist item yang akan dibangun.
- **Dose Cap**: `backdrop-blur-md` hanya dipakai pada `<header>` sticky.

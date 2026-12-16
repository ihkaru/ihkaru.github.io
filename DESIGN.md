# Design Direction Contract: `ihkaru.github.io`

> **Prinsip Dasar**: Dirancang untuk konversi klien layanan di Threads dan pembuktian teknis bagi rekruter, bebas dari klise AI (*anti-slop*), berwibawa, dan berbasis bukti nyata (*evidence-first*).

---

## 1. Audit Anti-AI-Slop (Riset Web Desember 2026)

Berdasarkan riset web langsung pada Desember 2026 terhadap kritik komunitas desain dan engineering (Reddit, Hacker News, praktisi UI):
- **Pola yang Dilarang**:
  - Tipografi seragam satu keluarga (*Inter* / *Roboto* / *Space Grotesk* + *Space Mono* uppercase wide-tracked eyebrows).
  - Kotak kartu seragam `rounded-2xl` dengan ikon Lucide di dalam kotak berlatar tipis (`bg-emerald-50`) dan daftar centang hijau generik.
  - Gradien ungu-cyan, glow dekoratif, pil eyebrow di atas `H1`, serta nesting kartu di dalam kartu.
  - Label pengembangan mentah (`TODO: Media Demo`) yang tampil ke pengunjung.
- **Keputusan & Alasan Satu Baris**:
  - *Mengapa Newsreader + Google Sans + IBM Plex Mono?* Kontras serif editorial ber-ukuran optik (*Newsreader* dengan aksen italic) memecah kebosanan template SaaS sambil menjaga keterbacaan UI (*Google Sans*) dan presisi angka/kode (*IBM Plex Mono*).
  - *Mengapa kanvas Kertas Arsip Hangat (`#f4f0e8`) + Hijau Pinus (`#1b4332`) & Terakota (`#9a3412`)?* Palet fisik hangat berkarakter editorial membedakan portofolio dari tema abu-abu Tailwind generik, dengan Dark Ink (`#121110`) sebagai opsi toggle.
  - *Mengapa garis pembatas 1px (hairline ledger) & pita kontras terbalik pada paket custom?* Menghilangkan dinding kotak `rounded-2xl` yang seragam dan menciptakan ritme visual asimetris yang terstruktur.

---

## 2. Struktur Dual-Mode
1. **Mode Default (`/` | Services & Demo)**:
   - Ditujukan untuk pemilik UMKM, freelancer, admin kantor, dan tim bisnis dari Threads.
   - Bahasa lugas berorientasi hasil tanpa jargon teknis berlebihan.
2. **Mode Engineering (`#engineering`)**:
   - Ditujukan untuk rekruter, CTO, dan sesama engineer.
   - Menampilkan 5 karya arsitektural terkurasi (`Research Bench`, `Aina`, `Cerdas`, `Lumis`, `Propylon Gateway`).

---

## 3. Palet Warna & Kontras (WCAG AA Verified)
- **Light Mode (Default - Warm Archival Paper)**:
  - Canvas: `#f4f0e8`, Surface: `#faf8f3`, Hairline Border: `#d6cfc2`
  - Ink Primary: `#161513` (rasio 16.06:1), Ink Muted: `#524d46` (rasio 7.36:1)
  - Primary Accent: `#1b4332` dengan teks putih (rasio 11.08:1)
  - Editorial Warm Accent: `#9a3412` di atas `#f4f0e8` (rasio 6.43:1)
- **Dark Mode (Opsional via Toggle - Warm Obsidian Ink)**:
  - Canvas: `#121110`, Surface: `#1a1816`, Hairline Border: `#2e2a26`
  - Ink Primary: `#f4f0e8` (rasio 16.59:1), Ink Muted: `#a8a29e` (rasio 7.48:1)
  - Primary Accent: `#d97757` dengan teks `#121110` (rasio 6.04:1)

---

## 4. Dials Liveliness & Aksesibilitas
- **ENERGY 2 / RHYTHM 3 / MOTION 1**: Editorial tenang dengan variasi komposisi nyata antar-bagian dan transisi hover/accordion `<= 150ms`.
- **Dose Cap**: `backdrop-blur-md` hanya dipakai pada `<header>` sticky; grain kertas SVG inline di `body::before` pada opasitas `0.025`.
- **Aksesibilitas**: Target sentuh `>= 44px`, `cursor: pointer` di base layer, focus ring kontras tinggi, dan kepatuhan `prefers-reduced-motion: reduce`.

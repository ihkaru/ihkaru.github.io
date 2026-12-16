# GEMINI.md: Engineering & Architecture Guidelines

> **Project**: `ihkaru.github.io`  
> **Type**: Static Services Portfolio, Live Demo Hub & Systems Showcase  
> **Target Deployment**: GitHub Pages (`https://ihkaru.github.io/`)

---

## Arsitektur & Prinsip Desain

- **Framework**: **Svelte 5 (Runes)** dengan Vite 6 dan runtime **Bun**.
- **Styling**: **Tailwind CSS v4** dengan `@custom-variant dark (&:where(.dark, .dark *));`, default **Warm Editorial Light** + toggle **Dark Mode**.
- **Dual-Mode Architecture**:
  - `/` (`services`): Halaman konversi klien freelance & UMKM (Hero, Paket Layanan 2-band, Karya Live + Placeholder Demo, Alur Kerja & FAQ, Kontak).
  - `#engineering`: Tampilan teknis untuk rekruter dan sesama engineer (5 proyek terkurasi: `Research Bench`, `Aina`, `Cerdas`, `Lumis`, `Propylon Gateway`).
- **Standar Estetika & Aksesibilitas**: Mengikuti `DESIGN.md` (Zero Emoticon, Zero Em-Dash, `>= 44px` touch targets, `cursor: pointer` di base layer, WCAG AA contrast, `prefers-reduced-motion`).

---

## Daftar Placeholder Karya Berikutnya

Lihat panduan eksekusi lengkap di [docs/PORTFOLIO_BUILD_CHECKLIST.md](docs/PORTFOLIO_BUILD_CHECKLIST.md) untuk membangun 4 demo/tool statis dan melengkapi media demo bersih untuk `Aina`, `Cerdas`, `Lumis`, dan `Propylon`.

---

## Perintah Verifikasi & Build (The Gauntlet)

Semua perintah dijalankan menggunakan **Bun**:

```bash
# 1. Instalasi dependensi
bun install --frozen-lockfile

# 2. Type checking Svelte
bun run check

# 3. Build, sinkronisasi root GitHub Pages, dan Governance Gate
bun run build

# 4. Preview lokal
bun run preview
```

---

## Kebijakan Integritas & Anti-Leak
1. **Zero Mock & Honest Placeholders**: Semua metrik, demo, dan status proyek harus jujur. Demo yang belum selesai ditandai eksplisit sebagai placeholder (`Segera Hadir`).
2. **Zero Institutional Leaks**: Dilarang memasukkan domain internal, nama instansi, atau screenshot bersensor ke repositori publik ini.
3. **Portabilitas 100%**: Tidak merujuk path absolut lokal mesin pengembang atau kredensial apa pun.

import type { ProjectItem, PlannedDemoItem } from '../types/portfolio';

export const projects: ProjectItem[] = [
  {
    id: 'rekap-cepat',
    slug: 'rekap-cepat',
    title: {
      id: 'Rekap Cepat: Olah Excel/CSV ke Laporan PDF',
      en: 'Rekap Cepat: Client-Side Excel/CSV to PDF Report'
    },
    iconKey: 'file-spreadsheet',
    subtitle: {
      id: 'Tool gratis 100% di browser untuk membersihkan duplikat Excel/CSV, melihat grafik omzet, dan mengekspor laporan PDF A4 tanpa upload ke server.',
      en: '100% client-side browser tool to deduplicate messy Excel/CSV exports, chart revenue, and export A4 PDF reports with zero server uploads.'
    },
    category: 'web-tool',
    audience: 'both',
    status: 'live',
    priority: 1,
    repoUrl: 'https://github.com/ihkaru/ihkaru.github.io',
    liveUrl: 'https://ihkaru.github.io/tools/rekap-csv/',
    techStack: ['Svelte 5 Runes', 'TypeScript', 'PapaParse', 'read-excel-file', 'jsPDF'],
    businessImpact: {
      id: 'Drop file ekspor kasir atau marketplace langsung di HP/laptop: duplikat & baris TOTAL otomatis dibersihkan, ringkasan WhatsApp siap salin, dan laporan PDF A4 jadi dalam hitungan detik.',
      en: 'Drop POS or marketplace spreadsheets on phone or desktop: removes duplicates and summary rows automatically, generates WhatsApp digests, and exports A4 PDFs in seconds.'
    },
    screenshots: [
      {
        src: '/screenshots/rekap-cepat-web.png',
        caption: {
          id: 'Tampilan aktif Rekap Cepat (ihkaru.github.io/tools/rekap-csv/) mengolah data contoh Kedai Kopi Senja secara lokal di browser.',
          en: 'Live Rekap Cepat UI (ihkaru.github.io/tools/rekap-csv/) processing the sample coffee shop dataset locally in the browser.'
        }
      }
    ],
    metrics: [
      { label: 'Privasi', value: '100% Lokal', description: 'Zero file upload to any server' },
      { label: 'Hosting', value: 'Rp 0 / bln', description: 'Static GitHub Pages delivery' },
      { label: 'Format', value: 'CSV + XLSX', description: 'Auto-detect IDR & flexible dates' }
    ],
    highlights: {
      id: [
        'Membersihkan baris duplikat identik, baris kosong, baris TOTAL, dan status Dibatalkan secara otomatis.',
        'Merapikan penulisan nama produk yang tidak konsisten agar omzet per item terjumlah akurat.',
        'Ekspor 1 klik ke Laporan PDF A4, CSV bersih (UTF-8 BOM), dan ringkasan siap kirim ke WhatsApp.',
        'Dilengkapi 2 dataset contoh instan dan lazy-loading library PDF/Excel agar tetap ringan dibuka di HP.'
      ],
      en: [
        'Automatically removes exact duplicate rows, blank lines, TOTAL rows, and cancelled orders.',
        'Normalizes inconsistent product casing and whitespace so per-item totals aggregate accurately.',
        'One-click export to A4 vector PDF, clean UTF-8 CSV (with BOM), and formatted WhatsApp digest.',
        'Includes 2 instant sample datasets and lazy-loaded PDF/Excel engines for fast mobile loading.'
      ]
    },
    problemStatement: {
      id: 'Banyak pemilik UMKM dan admin harus merapikan file ekspor CSV/Excel berulang kali secara manual, atau ragu mengunggah data penjualan mereka ke situs konverter online yang mengirim file ke server asing.',
      en: 'Small business owners and admins waste time cleaning messy CSV/Excel exports manually or hesitate to upload sensitive sales data to server-side online converters.'
    },
    architectureSolution: {
      id: 'Mesin pembersih dan agregasi TypeScript O(N) murni di sisi klien dengan PapaParse, read-excel-file (MIT, bebas CVE SheetJS lama), grafik SVG interaktif, serta jsPDF yang di-load hanya saat tombol ekspor ditekan.',
      en: 'Pure O(N) client-side TypeScript cleaning and aggregation engine using PapaParse, MIT read-excel-file, pure SVG charts, and lazy-loaded jsPDF.'
    },
    architectureFlow: [
      { step: '01 Parse', title: 'Local File Reader', detail: 'Membaca CSV/TSV/XLSX langsung di memori browser tanpa upload.' },
      { step: '02 Clean', title: 'Dedupe & Normalize', detail: 'Membuang duplikat, baris TOTAL/batal, dan merapikan nama item.' },
      { step: '03 Analyze', title: 'Single-Pass Rollup', detail: 'Menghitung KPI omzet, tren periode, dan peringkat produk.' },
      { step: '04 Export', title: 'PDF / CSV / WA', detail: 'Menghasilkan laporan PDF A4, CSV bersih, dan teks ringkasan WA.' }
    ]
  },
  {
    id: 'booking-ku',
    slug: 'booking-ku',
    title: {
      id: 'BookingKu: Katalog & Reservasi WhatsApp Multi-Usaha',
      en: 'BookingKu: Multi-Vertical Catalog & WA Booking'
    },
    iconKey: 'calendar',
    subtitle: {
      id: 'Satu mesin web statis Rp 0 hosting untuk katalog layanan, jadwal anti-bentrok, antrean lokal, dan pesan WhatsApp otomatis lintas bidang usaha.',
      en: 'One zero-hosting static web engine for service catalogs, conflict-free scheduling, local queue management, and pre-filled WhatsApp bookings.'
    },
    category: 'web-tool',
    audience: 'both',
    status: 'live',
    priority: 2,
    repoUrl: 'https://github.com/ihkaru/ihkaru.github.io',
    liveUrl: 'https://ihkaru.github.io/tools/booking-jasa/?preset=klinik',
    techStack: ['Svelte 5 Runes', 'TypeScript', 'Tailwind v4', 'localStorage Queue', 'GitHub Pages'],
    businessImpact: {
      id: 'Satu arsitektur inti yang langsung siap dipakai untuk klinik, studio/barbershop, dan laundry. Pelanggan memilih slot kosong sendiri lalu pesan masuk ke WhatsApp admin sudah rapi terformat.',
      en: 'One reusable core ready for clinics, studios/barbershops, and laundries. Customers pick open slots themselves and send cleanly formatted WhatsApp booking messages.'
    },
    screenshots: [
      {
        src: '/screenshots/booking-jasa-web.png',
        caption: {
          id: 'Tampilan aktif BookingKu (ihkaru.github.io/tools/booking-jasa/) dengan switcher preset Klinik, Studio, dan Laundry serta kunci slot otomatis.',
          en: 'Live BookingKu UI (ihkaru.github.io/tools/booking-jasa/) featuring Clinic, Studio, and Laundry presets with automatic slot locking.'
        }
      }
    ],
    metrics: [
      { label: 'Preset Usaha', value: '3 Bidang', description: 'Klinik, Studio, Laundry from 1 engine' },
      { label: 'Hosting', value: 'Rp 0 / bln', description: 'Static GitHub Pages delivery' },
      { label: 'Antrean', value: 'Anti-Bentrok', description: 'Browser localStorage slot locking' }
    ],
    highlights: {
      id: [
        'Tiga skenario bisnis nyata (Klinik, Studio/Barbershop, Laundry) dalam satu basis kode modular.',
        'Pencarian cepat, filter kategori, hitung subtotal durasi & harga otomatis, dan penguncian slot terisi.',
        'Pratinjau format pesan WhatsApp real-time + tombol salin + kirim langsung ke nomor admin.',
        'Panel antrean lokal untuk mengubah status (Menunggu, Terkonfirmasi, Selesai) tanpa backend.'
      ],
      en: [
        'Three real Indonesian business presets (Clinic, Studio/Barbershop, Laundry) from one modular codebase.',
        'Instant search, category filters, automatic price & duration rollup, and occupied slot locking.',
        'Live WhatsApp message preview with one-click copy and direct dispatch.',
        'Local admin queue panel for cycling booking statuses without any server.'
      ]
    },
    problemStatement: {
      id: 'Banyak klinik kecil, studio jasa, dan laundry menerima reservasi langsung lewat chat tanpa struktur sehingga admin kewalahan menyalin data dan jadwal sering bentrok.',
      en: 'Small clinics, service studios, and laundries take unstructured bookings over chat, causing manual copy-paste fatigue and double-booked slots.'
    },
    architectureSolution: {
      id: 'Arsitektur berbasis preset data (VERTICAL_PRESETS) dengan fungsi murni teruji unit test, manajemen state Svelte 5 runes, dan persistensi localStorage agar dapat di-hosting gratis tanpa server.',
      en: 'Preset-driven architecture (VERTICAL_PRESETS) backed by unit-tested pure helpers, Svelte 5 runes state, and localStorage persistence for zero-cost static hosting.'
    },
    architectureFlow: [
      { step: '01 Preset', title: 'Vertical Config', detail: 'Memuat katalog, jam operasional, dan label sesuai jenis usaha.' },
      { step: '02 Filter', title: 'Catalog Selection', detail: 'Cari layanan, pilih multi-item, hitung estimasi harga & durasi.' },
      { step: '03 Lock', title: 'Slot Validation', detail: 'Cek slot terisi di localStorage dan validasi form sebelum simpan.' },
      { step: '04 Dispatch', title: 'WA & Queue', detail: 'Simpan ke antrean admin lokal dan buka pesan WhatsApp terformat.' }
    ]
  },
  {
    id: 'research-bench',
    slug: 'research-bench',
    title: {
      id: 'Research Bench: Web Analitik & Katalog Filterable',
      en: 'Research Bench: Filterable Web Analytics & Catalog'
    },
    iconKey: 'bar-chart',
    subtitle: {
      id: 'Aplikasi web statis untuk membandingkan puluhan opsi bisnis secara objektif tanpa biaya server bulanan.',
      en: 'Static web application for comparing dozens of business options objectively at zero monthly server cost.'
    },
    category: 'web-tool',
    audience: 'both',
    status: 'live',
    priority: 3,
    repoUrl: 'https://github.com/ihkaru/research-bench',
    liveUrl: 'https://ihkaru.github.io/research-bench/',
    techStack: ['Svelte 5 Runes', 'TypeScript', 'Bun', 'JSONL Git-as-DB', 'GitHub Pages'],
    businessImpact: {
      id: 'Mengubah catatan riset mentah menjadi skor Fit 0-100, matriks Kuadran 2x2 interaktif, dan perbandingan 3 opsi sekaligus di HP dengan biaya hosting Rp 0/bulan.',
      en: 'Turns raw research notes into 0-100 Fit scores, an interactive 2x2 Quadrant matrix, and 3-way mobile comparisons at $0/month hosting cost.'
    },
    screenshots: [
      {
        src: '/screenshots/research-bench-list.png',
        caption: {
          id: 'Tampilan aktif Research Bench (ihkaru.github.io/research-bench) berisi 50 kasus tervalidasi dengan filter instan di browser.',
          en: 'Live Research Bench UI (ihkaru.github.io/research-bench) ranking 50 validated cases with instant client-side filtering.'
        }
      }
    ],
    metrics: [
      { label: 'Hosting', value: 'Rp 0 / bln', description: 'GitHub Pages static deployment' },
      { label: 'Bundle', value: '~40 KB', description: 'Gzipped Svelte 5 + scoring engine' },
      { label: 'Model', value: 'Schema-Driven', description: 'Reusable across any catalog or dataset' }
    ],
    highlights: {
      id: [
        'Filter dan pengurutan instan langsung di browser tanpa menunggu loading server.',
        'Kuadran 2x2 interaktif (Cost vs Return) dengan zoom dan pan nyaman di layar HP.',
        'Arsitektur berbasis schema.json dan items.jsonl, mudah dipakai ulang untuk katalog produk atau direktori bisnis.',
        'Biaya server Rp 0 per bulan karena 100% statis dan otomatis tervalidasi saat git push.'
      ],
      en: [
        'Instant client-side filtering and sorting with zero server roundtrips.',
        'Interactive 2x2 Cost vs Return quadrant with smooth mobile zoom and pan.',
        'Schema-driven architecture (schema.json + items.jsonl), easily adapted for product catalogs or directories.',
        'Zero monthly server bill via automated GitHub Pages static deployment.'
      ]
    },
    problemStatement: {
      id: 'Banyak pemilik usaha dan tim riset memakai spreadsheet berat atau membayar hosting mahal hanya untuk menampilkan katalog dan perbandingan data yang sebenarnya bisa berjalan statis.',
      en: 'Many businesses pay for bloated hosting or struggle with slow spreadsheets just to publish filterable catalogs and comparison matrices.'
    },
    architectureSolution: {
      id: 'Aplikasi statis Svelte 5 yang membaca JSONL tervalidasi CI dan menjalankan normalisasi serta pembobotan dinamis langsung di perangkat pengguna.',
      en: 'Static Svelte 5 decision engine reading CI-validated JSONL data to run min-max normalization and custom weighting directly in the browser.'
    },
    architectureFlow: [
      { step: '01 Data', title: 'JSONL Git-as-DB', detail: 'Data terstruktur disimpan di repositori dan divalidasi otomatis.' },
      { step: '02 Gate', title: 'CI Schema Check', detail: 'Skrip Bun memastikan keunikan ID, tipe metrik, dan tautan sumber.' },
      { step: '03 Score', title: 'Client-Side Engine', detail: 'Normalisasi polaritas dan penghitungan skor instan di browser.' },
      { step: '04 Deploy', title: 'Static Edge Hosting', detail: 'Bundel ~40 KB terbit otomatis ke GitHub Pages tanpa VPS.' }
    ]
  },
  {
    id: 'aina',
    slug: 'aina',
    title: {
      id: 'Aina: Asisten WhatsApp & Otomasi Laporan',
      en: 'Aina: WhatsApp AI & Report Automation'
    },
    iconKey: 'bot',
    subtitle: {
      id: 'Asisten kerja otonom di WhatsApp untuk mengolah data mentah menjadi Google Sheet rapi dan dokumen PDF formal.',
      en: 'Autonomous WhatsApp co-worker that compiles raw messages and spreadsheets into clean Google Sheets and formal PDFs.'
    },
    category: 'automation',
    audience: 'both',
    status: 'preparing-demo',
    priority: 3,
    techStack: ['Rust 2024', 'Whatsmeow', 'SQLite FTS5', 'Typst PDF', 'Google Sheets API'],
    businessImpact: {
      id: 'Memangkas pekerjaan rekap manual berjam-jam: cukup kirim perintah atau file lewat chat WhatsApp, sistem menyusun Google Sheet multi-tab dan laporan PDF dalam hitungan menit.',
      en: 'Eliminates hours of manual spreadsheet aggregation: send a request on WhatsApp and receive structured Google Sheets and PDF reports in minutes.'
    },
    placeholderSpec: {
      badge: {
        id: 'Demo Bisnis Sedang Disiapkan',
        en: 'Clean Business Demo In Progress'
      },
      headline: {
        id: 'Rekaman video 30 detik & tautan Google Sheet demo bisnis fiktif dijadwalkan tayang di sini',
        en: 'A 30-second video walkthrough and public demo Google Sheet are scheduled here'
      },
      scenario: {
        id: 'Skenario demo yang disiapkan: pemilik kedai kopi mengirim chat WhatsApp untuk merekap penjualan mingguan menjadi Google Sheet 3 tab + Invoice/Laporan PDF bersih tanpa sensor.',
        en: 'Planned scenario: a coffee shop owner messages WhatsApp to compile weekly sales into a 3-tab Google Sheet and clean PDF report.'
      },
      nextBuildItems: {
        id: [
          'Rekam video layar 25-30 detik skenario bisnis fiktif (0 kotak blur)',
          'Siapkan 1 Google Sheet demo view-only agar bisa diklik langsung oleh calon klien',
          'Ekspor 1 contoh PDF Typst bertema bisnis UMKM (rekap omzet & stok)'
        ],
        en: [
          'Record a clean 25-30s screen walkthrough using a fictional business scenario',
          'Publish one view-only demo Google Sheet for visitors to inspect directly',
          'Generate one sample business PDF report via Typst'
        ]
      }
    },
    metrics: [
      { label: 'Search', value: '<5ms', description: 'SQLite FTS5 BM25 memory retrieval' },
      { label: 'Quota Pool', value: 'Multi-Akun', description: 'Auto-failover routing without 429 downtime' },
      { label: 'Core', value: 'Hexagonal Rust', description: 'Clean ports and adapters architecture' }
    ],
    highlights: {
      id: [
        'Otomasi end-to-end dari chat WhatsApp ke Google Sheet multi-tab dan PDF siap cetak.',
        'Memori percakapan SQLite FTS5 (<5ms) menjaga konteks antar-hari tetap akurat.',
        'Kontrol akses file per pemilik (DAC) mencegah dokumen tim tercampur atau bocor.',
        'Pool multi-akun otomatis menjaga antrean tugas tetap berjalan saat satu kuota API habis.'
      ],
      en: [
        'End-to-end workflow from WhatsApp messages to multi-tab Google Sheets and print-ready PDFs.',
        'Sub-5ms SQLite FTS5 memory retrieval keeps multi-day task context accurate.',
        'Per-custodian file access control prevents cross-user document leakage.',
        'Automatic multi-account quota failover keeps background jobs running.'
      ]
    },
    problemStatement: {
      id: 'Bot WhatsApp biasa hanya menjawab tanya jawab statis atau membungkus API LLM yang boros kuota, mudah lupa konteks, dan tidak mampu menghasilkan file kerja nyata seperti Sheet atau PDF.',
      en: 'Conventional WhatsApp bots only handle static FAQs or thin LLM wrappers that lose context and cannot produce real deliverables like Sheets or PDFs.'
    },
    architectureSolution: {
      id: 'Mesin Pure Rust 2024 berarsitektur heksagonal yang menghubungkan webhook Whatsmeow, memori FTS5, pool kuota multi-akun, dan generator dokumen Typst/Google Sheets.',
      en: 'Pure Rust 2024 hexagonal engine connecting Whatsmeow webhooks, FTS5 memory, multi-account quota pooling, and Typst/Sheets document generators.'
    },
    architectureFlow: [
      { step: '01 Ingress', title: 'Webhook WhatsApp', detail: 'Pesan dan lampiran diterima dari daemon Whatsmeow.' },
      { step: '02 Memory', title: 'FTS5 Context Lookup', detail: 'Mengambil riwayat relevan dan mengecek izin akses dokumen.' },
      { step: '03 Compute', title: 'Automated Pipeline', detail: 'Membersihkan data, menyusun tab Google Sheet, dan mengompilasi PDF.' },
      { step: '04 Egress', title: 'Clean WA Delivery', detail: 'Mengirim ringkasan hasil dan tautan file langsung ke chat WhatsApp.' }
    ]
  },
  {
    id: 'cerdas',
    slug: 'cerdas',
    title: {
      id: 'Cerdas: Aplikasi Form Lapangan Offline',
      en: 'Cerdas: Offline Field Data Collection App'
    },
    iconKey: 'database',
    subtitle: {
      id: 'Alternatif mandiri pengganti AppSheet untuk tim lapangan, survei, dan inspeksi outlet tanpa biaya per pengguna.',
      en: 'Self-hosted AppSheet alternative for field teams, surveys, and outlet inspections with zero per-seat fees.'
    },
    category: 'field-app',
    audience: 'both',
    status: 'preparing-demo',
    priority: 4,
    repoUrl: 'https://github.com/ihkaru/cerdas',
    techStack: ['Laravel 12 Octane', 'FrankenPHP', 'Vue 3', 'Framework7', 'Capacitor', 'SQLite'],
    businessImpact: {
      id: 'Menghemat biaya lisensi AppSheet ($10/user/bulan) menjadi Rp 0 per pengguna. Tim lapangan tetap bisa input form, foto, dan GPS di area tanpa sinyal.',
      en: 'Eliminates AppSheet per-seat licensing ($10/user/month). Field staff keep capturing forms, photos, and GPS even with zero signal.'
    },
    placeholderSpec: {
      badge: {
        id: 'Demo Bisnis Sedang Disiapkan',
        en: 'Business Field Demo In Progress'
      },
      headline: {
        id: 'Tangkapan layar form inspeksi outlet, Visual Form Builder & dashboard rekap sedang disiapkan',
        en: 'Clean outlet inspection form, visual form builder, and summary dashboard shots are scheduled'
      },
      scenario: {
        id: 'Skenario demo yang disiapkan: Form Kunjungan Sales / Audit Toko (foto etalase, GPS lokasi, checklist kondisi) lengkap dengan tampilan Form Builder dan tombol ekspor Excel.',
        en: 'Planned scenario: Sales Visit / Store Audit checklist (storefront photo, GPS tag, condition form) alongside the Visual Form Builder and Excel export.'
      },
      nextBuildItems: {
        id: [
          'Buat 1 skema form bisnis nyata (Audit Outlet / Kunjungan Sales) dengan data dummy bersih',
          'Ambil 3 screenshot utuh: Form Android, Visual Form Builder, dan Tabel Rekap',
          'Tambahkan video singkat sinkronisasi offline ke online'
        ],
        en: [
          'Build 1 realistic business form schema (Store Audit / Sales Visit) with clean sample data',
          'Capture 3 full screenshots: Mobile Form, Visual Form Builder, and Summary Table',
          'Record a short offline-to-online sync clip'
        ]
      }
    },
    metrics: [
      { label: 'User Limit', value: 'Unlimited', description: 'Zero per-seat monthly fee' },
      { label: 'Sync Mode', value: 'Offline-First', description: 'Local SQLite + bidirectional sync' },
      { label: 'Backend', value: 'Octane Worker', description: 'Laravel 12 + FrankenPHP concurrency' }
    ],
    highlights: {
      id: [
        'Visual Form Editor: susun form bertingkat, logika tampil/sembunyi (Show If), dan validasi rumus.',
        'Simpan lokal di SQLite HP sehingga input data tetap cepat walau sinyal internet hilang.',
        'Pengambilan foto dan titik koordinat GPS langsung dari aplikasi lapangan.',
        'Sinkronisasi dua arah otomatis ke server begitu koneksi kembali tersedia.'
      ],
      en: [
        'Visual Form Editor: build nested schemas, conditional visibility, and formula validations.',
        'Local SQLite persistence keeps field entry fast even with zero connectivity.',
        'Native photo capture and offline GPS coordinate tagging.',
        'Bidirectional background sync with conflict handling when back online.'
      ]
    },
    problemStatement: {
      id: 'Layanan no-code seperti AppSheet membatasi akun gratis hanya 10 pengguna dan mengenakan biaya $10/user/bulan, sehingga sangat mahal saat tim lapangan berjumlah puluhan hingga ratusan orang.',
      en: 'No-code tools like AppSheet cap free plans at 10 users and charge $10/user/month, becoming expensive for larger field teams.'
    },
    architectureSolution: {
      id: 'Monorepo yang menggabungkan backend worker Laravel 12 Octane (FrankenPHP), Visual Form Editor berbasis Vue 3, serta klien Android/PWA dengan penyimpanan SQLite.',
      en: 'Unified monorepo pairing a Laravel 12 Octane (FrankenPHP) backend, Vue 3 visual schema editor, and Framework7 + SQLite mobile client.'
    },
    architectureFlow: [
      { step: '01 Schema', title: 'Visual Form Builder', detail: 'Admin menyusun pertanyaan, validasi, dan aturan kondisional.' },
      { step: '02 Capture', title: 'Offline SQLite App', detail: 'Petugas mengisi form, foto, dan GPS di lokasi tanpa internet.' },
      { step: '03 Sync', title: 'Bidirectional Sync', detail: 'Data tersinkronisasi aman ke server saat sinyal tersedia.' },
      { step: '04 Export', title: 'Clean Recap Output', detail: 'Rekap hasil lapangan siap diunduh ke Excel atau dipantau real-time.' }
    ]
  },
  {
    id: 'lumis',
    slug: 'lumis',
    title: {
      id: 'Lumis: Platform Chat AI Hemat Memori',
      en: 'Lumis: Ultra-Lightweight AI Chat Platform'
    },
    iconKey: 'cpu',
    subtitle: {
      id: 'Antarmuka percakapan AI enterprise dalam Pure Rust dan Svelte 5 dengan konsumsi RAM di bawah 25 MB saat idle.',
      en: 'Enterprise AI chat and orchestration interface in Pure Rust and Svelte 5 with under 25 MB idle RAM footprint.'
    },
    category: 'systems',
    audience: 'engineering',
    status: 'preparing-demo',
    priority: 6,
    repoUrl: 'https://github.com/ihkaru/lumis',
    techStack: ['Rust 1.93', 'Axum 0.8', 'Svelte 5 Runes', 'Bun 1.4', 'SQLite WAL', 'PostgreSQL'],
    businessImpact: {
      id: 'Menekan kebutuhan RAM server AI internal hingga 10x lebih hemat (<25 MB idle) dibanding solusi Python/Node.js, sekaligus memblokir kebocoran secret melalui guardrail SIMD.',
      en: 'Reduces internal AI server RAM usage by 10x (<25 MB idle) compared to Python/Node.js stacks while blocking secret leaks via SIMD guardrails.'
    },
    placeholderSpec: {
      badge: {
        id: 'Showcase Engineering',
        en: 'Engineering Showcase'
      },
      headline: {
        id: 'Tangkapan layar ruang chat Generative UI & log benchmark RAM siap ditambahkan',
        en: 'Active chat workspace screenshot and RSS memory benchmark log scheduled'
      },
      scenario: {
        id: 'Menampilkan sesi chat aktif dengan streaming Markdown + widget interaktif dan perbandingan memori nyata terhadap Open WebUI/LibreChat.',
        en: 'Will showcase an active streaming chat session with interactive OpenUI widgets alongside measured RSS memory comparisons.'
      },
      nextBuildItems: {
        id: [
          'Ambil screenshot ruang chat aktif (bukan halaman login) dengan percakapan contoh bersih',
          'Sertakan output benchmark RSS memory aktual dari container produksi'
        ],
        en: [
          'Capture active chat workspace screenshot (not the login gate)',
          'Attach measured container RSS memory benchmark output'
        ]
      }
    },
    metrics: [
      { label: 'Idle RAM', value: '<25 MB', description: 'Pure Rust Axum runtime footprint' },
      { label: 'DLP Scan', value: 'O(N+Z)', description: 'SIMD Aho-Corasick secret inspection' },
      { label: 'License', value: 'MIT', description: 'Clean-room enterprise ownership' }
    ],
    highlights: {
      id: [
        'Konsumsi RAM <25 MB saat idle berkat backend Axum Rust dan frontend Svelte 5 tanpa Virtual DOM.',
        'Pemindaian DLP Aho-Corasick berkecepatan tinggi mencegah secret/API key terkirim ke model.',
        'Dukungan database pluggable dari SQLite WAL lokal hingga PostgreSQL pool.',
        'Generative UI Canvas merender widget interaktif langsung dari stream respons AI.'
      ],
      en: [
        'Under 25 MB idle RAM via Pure Rust Axum backend and Virtual-DOM-free Svelte 5 frontend.',
        'High-speed Aho-Corasick DLP scanning prevents secret or PII exfiltration.',
        'Pluggable database layer supporting local SQLite WAL and PostgreSQL pools.',
        'Generative UI Canvas renders interactive widgets directly from streaming AI output.'
      ]
    },
    problemStatement: {
      id: 'Antarmuka chat LLM berbasis Python atau Node.js sering memakan 300 MB hingga 1.5 GB RAM per instance dan lambat saat startup di VPS kecil.',
      en: 'Python and Node.js LLM interfaces commonly consume 300 MB to 1.5 GB RAM per instance and bloat small VPS deployments.'
    },
    architectureSolution: {
      id: 'Implementasi clean-room menggunakan Axum 0.8 (Rust) dan Svelte 5 Runes dengan guardrail SIMD DLP, audit log terstruktur, serta streaming SSE berlatensi rendah.',
      en: 'Clean-room Axum 0.8 (Rust) and Svelte 5 Runes architecture with SIMD DLP inspection, structured audit logs, and low-overhead SSE streaming.'
    },
    architectureFlow: [
      { step: '01 Auth', title: 'Session & SSO Guard', detail: 'Validasi sesi pengguna dan kebijakan akses model.' },
      { step: '02 DLP', title: 'SIMD Secret Scanner', detail: 'Inspeksi payload O(N+Z) sebelum request diteruskan ke LLM.' },
      { step: '03 Route', title: 'Model Gateway', detail: 'Routing permintaan ke penyedia model via koneksi persisten.' },
      { step: '04 Stream', title: 'Svelte 5 OpenUI', detail: 'Streaming token dan widget interaktif di sisi klien.' }
    ]
  },
  {
    id: 'propylon',
    slug: 'propylon',
    title: {
      id: 'Propylon Gateway: Zero-Trust MCP Control Plane',
      en: 'Propylon Gateway: Zero-Trust MCP Control Plane'
    },
    iconKey: 'shield',
    subtitle: {
      id: 'Reverse proxy, broker kredensial, dan enklaf analitik DuckDB/Polars untuk Model Context Protocol dalam Pure Rust.',
      en: 'Reverse proxy, credential broker, and DuckDB/Polars analytical enclave for Model Context Protocol in Pure Rust.'
    },
    category: 'systems',
    audience: 'engineering',
    status: 'preparing-demo',
    priority: 6,
    repoUrl: 'https://github.com/ihkaru/propylon-gateway',
    techStack: ['Rust 2024', 'Zero-Unsafe', 'MCP Spec', 'DuckDB', 'Polars', 'SHA-256 Audit'],
    businessImpact: {
      id: 'Mengolah dataset 128 MB+ secara in-situ di memori gateway sehingga hanya ringkasan <1 KB yang dikirim ke AI (hemat token >99,9%) tanpa mengekspos API key mentah.',
      en: 'Aggregates 128 MB+ datasets in-situ inside gateway memory, returning <1 KB summaries to AI (>99.9% egress cut) without exposing raw API keys.'
    },
    placeholderSpec: {
      badge: {
        id: 'Showcase Engineering',
        en: 'Engineering Showcase'
      },
      headline: {
        id: 'Diagram topologi MCP & bukti hasil uji suite 189 test siap ditampilkan',
        en: 'MCP control plane topology and 189-test verification trace scheduled'
      },
      scenario: {
        id: 'Menampilkan alur broker kredensial zero-knowledge dan log audit hash-chain SHA-256 tanpa layar blokir akses.',
        en: 'Will showcase the zero-knowledge credential broker and SHA-256 hash-chain audit log.'
      },
      nextBuildItems: {
        id: [
          'Tambahkan cuplikan CLI / konsol admin lokal yang bersih tanpa data sensitif',
          'Lampirkan output cargo nextest (189 passed) sebagai bukti verifikasi'
        ],
        en: [
          'Capture a clean local admin console view without sensitive tenant details',
          'Attach cargo nextest output as verification evidence'
        ]
      }
    },
    metrics: [
      { label: 'Memory Safety', value: 'Zero Unsafe', description: '#![deny(unsafe_code)] enforced' },
      { label: 'Test Suite', value: '189 Passed', description: 'Deterministic verification suite' },
      { label: 'Token Egress', value: '>99.9% Cut', description: 'In-situ DuckDB/Polars enclave' }
    ],
    highlights: {
      id: [
        'Dual-Stack MCP: kompatibel dengan spesifikasi MCP modern dan klien generasi sebelumnya.',
        'Zero-Knowledge Credential Broker: AI memanggil tool eksternal tanpa pernah melihat API key mentah.',
        'Enklaf Analitik In-Situ: menjalankan query DuckDB/Polars pada file besar sebelum dikirim ke model.',
        'Hot-Reload Atomik: pembaruan kebijakan dan daftar tool tanpa memutus koneksi aktif.'
      ],
      en: [
        'Dual-Stack MCP: supports modern MCP specification and backward-compatible clients.',
        'Zero-Knowledge Credential Broker: agents invoke tools without ever reading raw API keys.',
        'In-Situ Analytical Enclave: runs DuckDB/Polars queries locally before returning compact results.',
        'Atomic Hot-Reload: updates policies and tool registries without dropping active streams.'
      ]
    },
    problemStatement: {
      id: 'Wrapper MCP sederhana sering berjalan sebagai proses tunggal yang rapuh, membocorkan kredensial mentah ke konteks LLM, dan boros token saat membaca file besar.',
      en: 'First-generation MCP wrappers are fragile single-process bridges that expose raw credentials to LLMs and waste tokens on large payloads.'
    },
    architectureSolution: {
      id: 'Control plane reverse proxy dalam Pure Rust 2024 dengan larangan unsafe code, broker token in-memory, enklaf DuckDB/Polars, dan rantai audit SHA-256.',
      en: 'Pure Rust 2024 reverse proxy control plane enforcing zero-unsafe invariants, in-memory token brokering, DuckDB/Polars enclaves, and SHA-256 audit chains.'
    },
    architectureFlow: [
      { step: '01 Policy', title: 'ABAC & Method Gate', detail: 'Validasi metode MCP dan batas anggaran FinOps.' },
      { step: '02 Broker', title: 'In-Memory Token Inject', detail: 'Menyuntikkan kredensial aman saat dispatch ke upstream.' },
      { step: '03 Enclave', title: 'DuckDB/Polars Query', detail: 'Mengagregasi dataset besar menjadi ringkasan <1 KB.' },
      { step: '04 Audit', title: 'SHA-256 Hash Chain', detail: 'Mencatat jejak eksekusi anti-tamper secara berurutan.' }
    ]
  }
];

export const plannedDemos: PlannedDemoItem[] = [
  {
    id: 'demo-booking-umkm',
    iconKey: 'calendar',
    title: {
      id: 'Demo Web Katalog & Booking WhatsApp (Niche Klinik / Jasa)',
      en: 'Business Catalog & WhatsApp Booking Demo (Clinic / Local Service)'
    },
    targetPath: 'ihkaru.github.io/demos/booking-umkm/',
    benefit: {
      id: 'Calon pelanggan bisa lihat daftar layanan, harga transparan, pilih jadwal, lalu langsung kirim format booking rapi ke WhatsApp Anda.',
      en: 'Customers browse services, transparent pricing, pick a slot, and send a pre-filled WhatsApp booking in one tap.'
    },
    statusLabel: {
      id: 'Segera Hadir',
      en: 'Coming Soon'
    },
    todoItems: {
      id: [
        'Buat 1 studi kasus bisnis fiktif spesifik (contoh: Klinik Gigi atau Barbershop)',
        'Sertakan filter layanan, kalkulator estimasi biaya, dan pemilih jadwal booking ke WA',
        'Deploy statis di /demos/booking-umkm/ dan uji kecepatan buka di HP'
      ],
      en: [
        'Build 1 focused fictional business demo (e.g. Dental Clinic or Barbershop)',
        'Include service filters, price estimator, and pre-filled WhatsApp booking slot',
        'Deploy statically at /demos/booking-umkm/ and verify mobile load speed'
      ]
    }
  },
  {
    id: 'demo-e-arsip',
    iconKey: 'folder-archive',
    title: {
      id: 'Demo E-Arsip & Administrasi Kantor/Sekolah Offline-First',
      en: 'Offline-First Office & School E-Archive Demo'
    },
    targetPath: 'ihkaru.github.io/demos/e-arsip/',
    benefit: {
      id: 'Kelola surat masuk/keluar, disposisi, grafik bulanan, dan ekspor Excel secara lokal di browser (IndexedDB) tanpa biaya sewa server.',
      en: 'Manage incoming/outgoing letters, dispositions, charts, and Excel exports locally in the browser at zero server cost.'
    },
    statusLabel: {
      id: 'Segera Hadir (Adaptasi Aset Lokal)',
      en: 'Coming Soon'
    },
    todoItems: {
      id: [
        'Adaptasi proyek lokal surat-sekolah (Dexie IndexedDB, cetak A4, ekspor XLSX)',
        'Isi 15 data contoh realistis milik sekolah fiktif (SDN Harapan Nusantara)',
        'Publish live demo statis agar bisa dicoba langsung oleh staf TU atau admin kantor'
      ],
      en: [
        'Adapt existing local surat-sekolah app (Dexie IndexedDB, A4 print, XLSX export)',
        'Seed 15 realistic sample records for a fictional school',
        'Publish static live demo for instant testing by school or office admins'
      ]
    }
  },
  {
    id: 'demo-flashlearn',
    iconKey: 'graduation-cap',
    title: {
      id: 'Demo Interaktif FlashLearn (Materi + Kuis + Kartu 3D)',
      en: 'Interactive FlashLearn Demo (Modules + Quiz + 3D Recall)'
    },
    targetPath: 'ihkaru.github.io/demos/flashlearn/',
    benefit: {
      id: 'Platform onboarding staf atau pelatihan internal: baca ringkas, uji kuis, lalu hafalkan poin penting lewat kartu 3D active-recall.',
      en: 'Team onboarding and training flow: concise reading, quick quiz, and instant 3D active-recall flashcards.'
    },
    statusLabel: {
      id: 'Segera Hadir (Perlu Isi Konten Demo)',
      en: 'Coming Soon'
    },
    todoItems: {
      id: [
        'Isi minimal 2 workspace publik nyata agar tidak menampilkan status "0 tersedia"',
        'Sediakan 1 mode demo langsung 1 klik tanpa harus login Google terlebih dahulu'
      ],
      en: [
        'Publish at least 2 real public workspaces so the catalog is never empty',
        'Provide a one-click guest demo mode without mandatory Google sign-in'
      ]
    }
  }
];

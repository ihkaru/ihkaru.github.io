import type { ServicePackage, WorkflowStep, FaqItem } from '../types/portfolio';

export const servicePackages: ServicePackage[] = [
  {
    id: 'web-static',
    tier: 'starter',
    icon: 'web',
    title: {
      id: 'Web Profil, Katalog & Booking WhatsApp',
      en: 'Fast Business Profile, Catalog & WA Booking'
    },
    engagement: {
      id: 'Sekali Jadi | Hosting Rp 0/bln',
      en: 'One-Time Build | $0/mo Hosting'
    },
    problem: {
      id: 'Butuh website bisnis yang cepat dibuka di HP tanpa terbebani biaya sewa server atau VPS bulanan.',
      en: 'Need a fast, mobile-first business website without recurring monthly VPS or hosting bills.'
    },
    deliverables: {
      id: [
        'Desain rapi responsif khusus kenyamanan pengunjung HP dan desktop',
        'Daftar layanan/produk + tombol booking langsung terformat ke WhatsApp',
        'Deploy ke GitHub Pages atau Cloudflare Pages (biaya server Rp 0/bulan)'
      ],
      en: [
        'Clean mobile-first interface tailored for phone and desktop visitors',
        'Service catalog with pre-filled WhatsApp booking buttons',
        'Deployed on GitHub or Cloudflare Pages ($0/month server bill)'
      ]
    },
    proofProjectIds: ['booking-ku', 'research-bench'],
    proofLabels: [
      {
        id: 'Coba Demo Booking WA Multi-Usaha: BookingKu',
        en: 'Try Multi-Vertical WA Booking: BookingKu'
      },
      {
        id: 'Coba Web Rp 0 Hosting: Research Bench',
        en: 'Try $0-Hosting Catalog: Research Bench'
      }
    ]
  },
  {
    id: 'data-automation',
    tier: 'starter',
    icon: 'data',
    title: {
      id: 'Otomasi Olah Data Excel, Sheet & Laporan PDF',
      en: 'Excel, Google Sheet & PDF Report Automation'
    },
    engagement: {
      id: 'Berbasis Scope | Sekali Jadi',
      en: 'Scope-Based | One-Time Build'
    },
    problem: {
      id: 'Sering lembur merapikan ribuan baris Excel/CSV, mencocokkan data, atau menyusun laporan PDF berulang.',
      en: 'Spending hours cleaning messy CSV/Excel files, reconciling tables, or formatting recurring PDF reports.'
    },
    deliverables: {
      id: [
        'Skrip atau tool browser otomatis pembersih dan rekap data dalam hitungan detik',
        'Ekspor rapi ke Google Sheet multi-tab atau dokumen PDF siap cetak',
        'Panduan pemakaian singkat + garansi perbaikan bug awal'
      ],
      en: [
        'Automated data cleaning and aggregation script or browser tool',
        'Structured export to multi-tab Google Sheets or print-ready PDF',
        'Clear usage guide + initial bug-fix guarantee'
      ]
    },
    proofProjectIds: ['rekap-cepat'],
    proofLabels: [
      {
        id: 'Coba Tool Gratis: Rekap Cepat (Excel/CSV -> PDF)',
        en: 'Try Free Browser Tool: Rekap Cepat (Excel/CSV -> PDF)'
      }
    ]
  },
  {
    id: 'wa-bot-custom',
    tier: 'custom',
    icon: 'bot',
    title: {
      id: 'Bot WhatsApp Bisnis, Integrasi AI & Aplikasi Lapangan Offline',
      en: 'Custom WhatsApp AI Assistant & Offline Field App'
    },
    engagement: {
      id: 'Discovery & Proposal | Custom Scope',
      en: 'Discovery & Proposal | Custom Scope'
    },
    problem: {
      id: 'Rekap order, notifikasi tim di WhatsApp, atau pendataan tim lapangan masih manual dan boros biaya langganan aplikasi per user.',
      en: 'Team WhatsApp workflows or field data collection are manual or locked behind expensive per-user SaaS subscriptions.'
    },
    deliverables: {
      id: [
        'Asisten WhatsApp untuk rekap transaksi, notifikasi grup, dan pembuatan laporan otomatis ke Sheet/PDF',
        'Alternatif AppSheet mandiri untuk tim lapangan (input foto, GPS, form offline di Android tanpa batas user)',
        'Arsitektur hemat RAM dengan pemisahan hak akses data dan serah terima kode penuh'
      ],
      en: [
        'WhatsApp assistant for transaction recaps, group digests, and automated Sheet/PDF generation',
        'Self-hosted AppSheet alternative for field teams (offline Android forms, photos, GPS, zero per-seat fees)',
        'Low-RAM architecture with access controls and full source handover'
      ]
    },
    proofProjectIds: ['aina', 'cerdas'],
    proofLabels: [
      {
        id: 'Lihat Alur Bot WA (Aina)',
        en: 'Inspect WA Bot Flow (Aina)'
      },
      {
        id: 'Lihat Alur App Lapangan (Cerdas)',
        en: 'Inspect Field App Flow (Cerdas)'
      }
    ]
  }
];

export const workflowSteps: WorkflowStep[] = [
  {
    step: '01',
    title: {
      id: 'Ceritakan Hambatan Anda',
      en: 'Share Your Bottleneck'
    },
    detail: {
      id: 'Kirim pesan di WhatsApp beserta contoh Excel, alur kerja manual, atau referensi website yang diinginkan. Konsultasi awal gratis.',
      en: 'Message me on WhatsApp with a sample spreadsheet, current manual flow, or website reference. Initial scoping is free.'
    }
  },
  {
    step: '02',
    title: {
      id: 'Sepakati Scope & Proposal',
      en: 'Approve Scope & Proposal'
    },
    detail: {
      id: 'Anda menerima rincian fitur, target waktu selesai, dan nilai investasi tetap di awal tanpa biaya tersembunyi.',
      en: 'You receive clear deliverables, timeline, and a fixed investment proposal upfront with zero hidden charges.'
    }
  },
  {
    step: '03',
    title: {
      id: 'Pantau Pratinjau Langsung',
      en: 'Review Live Preview'
    },
    detail: {
      id: 'Selama pengerjaan, saya kirimkan tautan pratinjau agar Anda bisa mengetes langsung di HP sebelum serah terima final.',
      en: 'During the build, you get preview links to test directly on your phone before final handover.'
    }
  },
  {
    step: '04',
    title: {
      id: 'Serah Terima & Garansi Awal',
      en: 'Handover & Initial Warranty'
    },
    detail: {
      id: 'Seluruh kode, akun/deploy, dan panduan pemakaian diserahkan penuh ke Anda beserta garansi perbaikan bug awal.',
      en: 'Full source code, deployment setup, and usage guide are handed over with an initial bug-fix warranty.'
    }
  }
];

export const faqItems: FaqItem[] = [
  {
    id: 'faq-hosting',
    question: {
      id: 'Kenapa biaya hosting website bisa Rp 0 per bulan?',
      en: 'How can website hosting cost $0 per month?'
    },
    answer: {
      id: 'Untuk website profil, katalog produk, kalkulator, maupun direktori data, seluruh halaman dibangun statis dan di-deploy ke GitHub Pages atau Cloudflare Pages. Anda hanya perlu bayar domain tahunan jika ingin memakai nama domain sendiri (.com / .id).',
      en: 'For business profiles, catalogs, calculators, and static data apps, pages are compiled statically and hosted on GitHub Pages or Cloudflare Pages. You only pay for a custom domain if you want one.'
    }
  },
  {
    id: 'faq-payment',
    question: {
      id: 'Bagaimana skema pembayaran, apakah harus lunas di awal?',
      en: 'How does payment work? Do I pay 100% upfront?'
    },
    answer: {
      id: 'Tidak. Untuk proyek terstruktur, DP 50% dibayarkan saat scope dan proposal disepakati, lalu 50% sisanya setelah hasil bisa Anda uji coba dan setujui. Untuk sistem custom, pembayaran dibagi per milestone.',
      en: 'No. For scoped engagements, 50% is paid upon proposal approval and 50% after you test and sign off on the working deliverable. Larger custom builds are split by milestones.'
    }
  },
  {
    id: 'faq-tech',
    question: {
      id: 'Saya tidak paham kode atau server, apakah dibantu sampai beres?',
      en: 'I am not technical. Will you handle the setup until it is live?'
    },
    answer: {
      id: 'Ya. Saya bantu dari penyiapan akun gratisnya, deploy sampai online, penyambungan domain, hingga video/catatan singkat cara mengubah teks atau mengoperasikan tool-nya.',
      en: 'Yes. I handle the free hosting setup, deployment, custom domain connection, and provide a short guide on how to operate or update it.'
    }
  },
  {
    id: 'faq-timeline',
    question: {
      id: 'Berapa lama pengerjaan dan bagaimana aturan revisinya?',
      en: 'How long does delivery take and how are revisions handled?'
    },
    answer: {
      id: 'Web profil/katalog atau skrip olah data sederhana umumnya selesai 3-7 hari kerja sejak materi siap. Paket sudah termasuk 2 kali putaran revisi minor agar hasil sesuai kebutuhan.',
      en: 'Simple business websites or data automation scripts typically ship in 3-7 business days once materials are ready, including 2 rounds of minor revisions.'
    }
  }
];

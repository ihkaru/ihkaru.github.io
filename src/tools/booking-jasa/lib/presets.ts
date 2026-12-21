import type { PresetId, VerticalPreset } from './types';

export const VERTICAL_PRESETS: Record<PresetId, VerticalPreset> = {
  klinik: {
    id: 'klinik',
    shortLabel: 'Klinik',
    businessName: 'Klinik Sehat Prima',
    sectorLabel: 'Klinik Gigi & Perawatan Umum',
    tagline: 'Pilih layanan, cek slot dokter yang kosong, dan kirim konfirmasi reservasi langsung lewat WhatsApp.',
    addressNote: 'Contoh Demo Interaktif (Data Fiktif Lokal)',
    openHours: 'Senin - Sabtu, 09.00 - 20.00 WIB',
    whatsappNumber: '6289625345646',
    slotLabel: 'Jam Kunjungan',
    customerLabel: 'Nama Pasien',
    notePlaceholder: 'Keluhan singkat atau permintaan dokter tertentu',
    slots: ['09:00', '10:00', '11:00', '13:30', '14:30', '16:00', '17:30', '19:00'],
    services: [
      {
        id: 'kl-konsul',
        name: 'Konsultasi & Pemeriksaan Gigi',
        category: 'Pemeriksaan',
        durationMin: 30,
        price: 75000,
        description: 'Pemeriksaan menyeluruh kondisi gigi, gusi, dan rencana perawatan.'
      },
      {
        id: 'kl-scaling',
        name: 'Scaling Pembersihan Karang Gigi',
        category: 'Perawatan',
        durationMin: 45,
        price: 250000,
        description: 'Pembersihan karang gigi rahang atas dan bawah plus polishing ringan.'
      },
      {
        id: 'kl-tambal',
        name: 'Tambal Gigi Komposit',
        category: 'Perawatan',
        durationMin: 45,
        price: 275000,
        description: 'Restorasi gigi berlubang dengan bahan komposit sewarna gigi.'
      },
      {
        id: 'kl-anak',
        name: 'Pemeriksaan & Fluoride Anak',
        category: 'Pemeriksaan',
        durationMin: 30,
        price: 165000,
        description: 'Kontrol gigi anak ramah pasien beserta lapisan pelindung fluoride.'
      },
      {
        id: 'kl-whitening',
        name: 'Brightening Care (In-Office)',
        category: 'Estetika',
        durationMin: 75,
        price: 850000,
        description: 'Perawatan pencerahan gigi satu sesi dengan evaluasi sensitivitas.'
      },
      {
        id: 'kl-kontrol',
        name: 'Kontrol Ortodonti / Behel',
        category: 'Perawatan',
        durationMin: 30,
        price: 150000,
        description: 'Penggantian karet, penyesuaian kawat, dan evaluasi progres bulanan.'
      }
    ]
  },
  studio: {
    id: 'studio',
    shortLabel: 'Studio',
    businessName: 'Kala Grooming Studio',
    sectorLabel: 'Barbershop & Studio Jasa',
    tagline: 'Booking kursi tanpa antre lama di lokasi. Pilih layanan, tentukan jam, dan konfirmasi otomatis ke admin.',
    addressNote: 'Contoh Demo Interaktif (Data Fiktif Lokal)',
    openHours: 'Setiap Hari, 10.00 - 21.00 WIB',
    whatsappNumber: '6289625345646',
    slotLabel: 'Slot Kursi',
    customerLabel: 'Nama Pelanggan',
    notePlaceholder: 'Preferensi model rambut atau nama kapster',
    slots: ['10:00', '11:00', '12:30', '14:00', '15:30', '17:00', '18:30', '20:00'],
    services: [
      {
        id: 'st-cut',
        name: 'Haircut & Hot Towel',
        category: 'Potong & Gaya',
        durationMin: 40,
        price: 55000,
        description: 'Konsultasi gaya, potong presisi, keramas, dan handuk hangat.'
      },
      {
        id: 'st-beard',
        name: 'Beard Trim & Shaping',
        category: 'Perawatan',
        durationMin: 25,
        price: 35000,
        description: 'Rapikan jenggot dan kumis dengan trim rapi plus aftershave.'
      },
      {
        id: 'st-combo',
        name: 'Complete Cut + Beard + Mask',
        category: 'Paket',
        durationMin: 70,
        price: 105000,
        description: 'Paket lengkap potong rambut, shaping jenggot, dan masker wajah.'
      },
      {
        id: 'st-scalp',
        name: 'Scalp Detox & Massage',
        category: 'Perawatan',
        durationMin: 35,
        price: 65000,
        description: 'Pembersihan kulit kepala dan pijat relaksasi bahu serta kepala.'
      },
      {
        id: 'st-color',
        name: 'Natural Hair Coloring',
        category: 'Potong & Gaya',
        durationMin: 60,
        price: 160000,
        description: 'Pewarnaan natural dengan formula rendah amonia dan vitamin rambut.'
      }
    ]
  },
  laundry: {
    id: 'laundry',
    shortLabel: 'Laundry',
    businessName: 'Rapi Laundry Express',
    sectorLabel: 'Laundry & Antar-Jemput',
    tagline: 'Pesan jadwal jemput cucian langsung dari HP tanpa chat bolak-balik menanyakan estimasi selesai.',
    addressNote: 'Contoh Demo Interaktif (Data Fiktif Lokal)',
    openHours: 'Setiap Hari, 07.00 - 20.00 WIB',
    whatsappNumber: '6289625345646',
    slotLabel: 'Jadwal Jemput',
    customerLabel: 'Nama & Unit',
    notePlaceholder: 'Alamat singkat atau catatan noda membandel',
    slots: ['08:00', '09:30', '11:00', '13:00', '14:30', '16:00', '17:30', '19:00'],
    services: [
      {
        id: 'ld-reg',
        name: 'Cuci Kering Lipat (3 kg)',
        category: 'Kiloan',
        durationMin: 1440,
        price: 24000,
        description: 'Paket reguler 24 jam, dipisah warna terang dan gelap.'
      },
      {
        id: 'ld-setrika',
        name: 'Cuci Setrika Rapi (3 kg)',
        category: 'Kiloan',
        durationMin: 1440,
        price: 30000,
        description: 'Dicuci bersih, disetrika uap, dan dikemas siap masuk lemari.'
      },
      {
        id: 'ld-exp',
        name: 'Express 6 Jam (3 kg)',
        category: 'Ekspres',
        durationMin: 360,
        price: 48000,
        description: 'Prioritas pencucian cepat untuk kebutuhan mendadak hari yang sama.'
      },
      {
        id: 'ld-bed',
        name: 'Cuci Bedcover / Selimut',
        category: 'Satuan',
        durationMin: 1440,
        price: 35000,
        description: 'Pencucian lembut mesin kapasitas besar agar isi tetap mengembang.'
      },
      {
        id: 'ld-sepatu',
        name: 'Deep Clean Sepatu',
        category: 'Satuan',
        durationMin: 1440,
        price: 40000,
        description: 'Sikat lembut midsole, upper, tali, dan pengeringan terkontrol.'
      }
    ]
  }
};

export const PRESET_ORDER: PresetId[] = ['klinik', 'studio', 'laundry'];

export function parsePresetId(raw: string | null): PresetId {
  if (raw === 'studio' || raw === 'laundry' || raw === 'klinik') return raw;
  return 'klinik';
}

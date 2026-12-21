import type { BookingDraft, BookingStatus, PresetId, SavedBooking, ServiceCatalogItem, VerticalPreset } from './types';

const STORAGE_KEY = 'ihkaru-bookingku-queue-v1';

export function formatRupiah(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString('id-ID')}`;
}

export function formatDuration(minutes: number): string {
  if (minutes >= 1440) {
    const days = Math.round(minutes / 1440);
    return `${days} hari`;
  }
  if (minutes >= 60) {
    const hrs = Math.floor(minutes / 60);
    const rem = minutes % 60;
    return rem > 0 ? `${hrs} jam ${rem} mnt` : `${hrs} jam`;
  }
  return `${minutes} mnt`;
}

export function getCategories(services: ServiceCatalogItem[]): string[] {
  const seen = new Set<string>();
  const out = ['Semua'];
  for (const s of services) {
    if (!seen.has(s.category)) {
      seen.add(s.category);
      out.push(s.category);
    }
  }
  return out;
}

export function filterServices(
  services: ServiceCatalogItem[],
  category: string,
  query: string
): ServiceCatalogItem[] {
  const q = query.trim().toLowerCase();
  return services.filter((item) => {
    if (category !== 'Semua' && item.category !== category) return false;
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });
}

export function getUpcomingDates(count = 7, baseDate = new Date()): Array<{ iso: string; day: string; label: string }> {
  const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const results: Array<{ iso: string; day: string; label: string }> = [];

  for (let i = 0; i < count; i++) {
    const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    results.push({
      iso: `${yyyy}-${mm}-${dd}`,
      day: i === 0 ? 'Hari ini' : days[d.getDay()],
      label: `${d.getDate()} ${months[d.getMonth()]}`
    });
  }
  return results;
}

export function summarizeSelected(services: ServiceCatalogItem[], selectedIds: string[]): {
  items: ServiceCatalogItem[];
  totalPrice: number;
  totalMinutes: number;
} {
  const idSet = new Set(selectedIds);
  const items = services.filter((s) => idSet.has(s.id));
  const totalPrice = items.reduce((acc, s) => acc + s.price, 0);
  const totalMinutes = items.reduce((acc, s) => acc + s.durationMin, 0);
  return { items, totalPrice, totalMinutes };
}

export function isSlotOccupied(
  bookings: SavedBooking[],
  presetId: PresetId,
  dateIso: string,
  slot: string
): boolean {
  return bookings.some(
    (b) => b.presetId === presetId && b.dateIso === dateIso && b.slot === slot
  );
}

export function validateDraft(draft: BookingDraft): string | null {
  if (draft.serviceIds.length === 0) return 'Pilih minimal satu layanan terlebih dahulu.';
  if (!draft.dateIso) return 'Pilih tanggal jadwal.';
  if (!draft.slot) return 'Pilih jam / slot yang tersedia.';
  if (draft.customerName.trim().length < 2) return 'Isi nama pemesan (minimal 2 huruf).';
  const digits = draft.customerPhone.replace(/\D/g, '');
  if (digits.length < 9) return 'Masukkan nomor WhatsApp yang valid.';
  return null;
}

export function buildWhatsAppText(preset: VerticalPreset, draft: BookingDraft): string {
  const { items, totalPrice, totalMinutes } = summarizeSelected(preset.services, draft.serviceIds);
  const serviceLines = items
    .map((s) => `- ${s.name} (${formatRupiah(s.price)})`)
    .join('\n');

  const lines = [
    `Halo ${preset.businessName}, saya ingin membuat reservasi:`,
    '',
    `Layanan:`,
    serviceLines || '- (belum dipilih)',
    `Total estimasi: ${formatRupiah(totalPrice)} (${formatDuration(totalMinutes)})`,
    `Tanggal: ${draft.dateIso}`,
    `${preset.slotLabel}: ${draft.slot} WIB`,
    `${preset.customerLabel}: ${draft.customerName.trim()}`,
    `WhatsApp: ${draft.customerPhone.trim()}`
  ];

  if (draft.notes.trim()) {
    lines.push(`Catatan: ${draft.notes.trim()}`);
  }
  lines.push('', 'Mohon konfirmasi ketersediaan slot. Terima kasih.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(phone: string, text: string): string {
  const cleanPhone = phone.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}

export function nextBookingStatus(current: BookingStatus): BookingStatus {
  if (current === 'Menunggu') return 'Terkonfirmasi';
  if (current === 'Terkonfirmasi') return 'Selesai';
  return 'Menunggu';
}

export function loadBookings(): SavedBooking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBookings(items: SavedBooking[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota failure
  }
}

export function createSeedBookings(baseDateIso: string): SavedBooking[] {
  return [
    {
      id: 'seed-kl-1',
      presetId: 'klinik',
      businessName: 'Klinik Sehat Prima',
      serviceNames: ['Scaling Pembersihan Karang Gigi'],
      totalPrice: 250000,
      totalMinutes: 45,
      dateIso: baseDateIso,
      slot: '10:00',
      customerName: 'Dina Larasati',
      customerPhone: '081234567890',
      notes: 'Contoh slot terisi agar tidak bentrok',
      status: 'Terkonfirmasi',
      createdAt: baseDateIso
    },
    {
      id: 'seed-st-1',
      presetId: 'studio',
      businessName: 'Kala Grooming Studio',
      serviceNames: ['Haircut & Hot Towel'],
      totalPrice: 55000,
      totalMinutes: 40,
      dateIso: baseDateIso,
      slot: '14:00',
      customerName: 'Raka Pratama',
      customerPhone: '081398765432',
      notes: 'Contoh antrean aktif lokal',
      status: 'Menunggu',
      createdAt: baseDateIso
    }
  ];
}

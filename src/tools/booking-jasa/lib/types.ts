export type PresetId = 'klinik' | 'studio' | 'laundry';
export type BookingStatus = 'Menunggu' | 'Terkonfirmasi' | 'Selesai';

export interface ServiceCatalogItem {
  id: string;
  name: string;
  category: string;
  durationMin: number;
  price: number;
  description: string;
}

export interface VerticalPreset {
  id: PresetId;
  shortLabel: string;
  businessName: string;
  sectorLabel: string;
  tagline: string;
  addressNote: string;
  openHours: string;
  whatsappNumber: string;
  slotLabel: string;
  customerLabel: string;
  notePlaceholder: string;
  slots: string[];
  services: ServiceCatalogItem[];
}

export interface BookingDraft {
  presetId: PresetId;
  serviceIds: string[];
  dateIso: string;
  slot: string;
  customerName: string;
  customerPhone: string;
  notes: string;
}

export interface SavedBooking {
  id: string;
  presetId: PresetId;
  businessName: string;
  serviceNames: string[];
  totalPrice: number;
  totalMinutes: number;
  dateIso: string;
  slot: string;
  customerName: string;
  customerPhone: string;
  notes: string;
  status: BookingStatus;
  createdAt: string;
}

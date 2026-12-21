import { describe, expect, it } from 'bun:test';
import {
  buildWhatsAppText,
  buildWhatsAppUrl,
  filterServices,
  formatDuration,
  formatRupiah,
  isSlotOccupied,
  nextBookingStatus,
  summarizeSelected,
  validateDraft
} from '../booking';
import { parsePresetId, VERTICAL_PRESETS } from '../presets';

describe('booking-jasa core logic', () => {
  it('parsePresetId defaults safely to klinik for unknown values', () => {
    expect(parsePresetId('studio')).toBe('studio');
    expect(parsePresetId('laundry')).toBe('laundry');
    expect(parsePresetId('unknown')).toBe('klinik');
    expect(parsePresetId(null)).toBe('klinik');
  });

  it('formatRupiah and formatDuration format Indonesian values without em dashes', () => {
    expect(formatRupiah(250000)).toBe('Rp 250.000');
    expect(formatDuration(45)).toBe('45 mnt');
    expect(formatDuration(75)).toBe('1 jam 15 mnt');
    expect(formatDuration(1440)).toBe('1 hari');
  });

  it('filterServices filters by category and case-insensitive query', () => {
    const services = VERTICAL_PRESETS.klinik.services;
    expect(filterServices(services, 'Semua', '').length).toBe(services.length);
    expect(filterServices(services, 'Estetika', '').length).toBe(1);
    expect(filterServices(services, 'Semua', 'scaling')[0]?.id).toBe('kl-scaling');
  });

  it('summarizeSelected calculates totals accurately', () => {
    const summary = summarizeSelected(VERTICAL_PRESETS.klinik.services, ['kl-konsul', 'kl-scaling']);
    expect(summary.items.length).toBe(2);
    expect(summary.totalPrice).toBe(325000);
    expect(summary.totalMinutes).toBe(75);
  });

  it('validateDraft rejects missing fields and accepts complete draft', () => {
    const base = {
      presetId: 'klinik' as const,
      serviceIds: ['kl-konsul'],
      dateIso: '2026-12-22',
      slot: '09:00',
      customerName: 'Budi',
      customerPhone: '081234567890',
      notes: ''
    };
    expect(validateDraft({ ...base, serviceIds: [] })).not.toBeNull();
    expect(validateDraft({ ...base, customerPhone: '123' })).not.toBeNull();
    expect(validateDraft(base)).toBeNull();
  });

  it('buildWhatsAppText and URL include all selected items and slot info', () => {
    const text = buildWhatsAppText(VERTICAL_PRESETS.studio, {
      presetId: 'studio',
      serviceIds: ['st-cut'],
      dateIso: '2026-12-22',
      slot: '11:00',
      customerName: 'Andi',
      customerPhone: '081234567890',
      notes: 'Fade tipis'
    });
    expect(text).toContain('Kala Grooming Studio');
    expect(text).toContain('Haircut & Hot Towel');
    expect(text).toContain('11:00 WIB');
    expect(text).toContain('Fade tipis');
    expect(buildWhatsAppUrl('0896-2534-5646', text)).toContain('https://wa.me/089625345646?text=');
  });

  it('isSlotOccupied detects matching bookings and nextBookingStatus cycles cleanly', () => {
    const sample = [
      {
        id: '1',
        presetId: 'klinik' as const,
        businessName: 'Klinik Sehat Prima',
        serviceNames: ['Konsultasi'],
        totalPrice: 75000,
        totalMinutes: 30,
        dateIso: '2026-12-22',
        slot: '10:00',
        customerName: 'Siti',
        customerPhone: '081234567890',
        notes: '',
        status: 'Menunggu' as const,
        createdAt: '2026-12-22'
      }
    ];
    expect(isSlotOccupied(sample, 'klinik', '2026-12-22', '10:00')).toBe(true);
    expect(isSlotOccupied(sample, 'klinik', '2026-12-22', '11:00')).toBe(false);
    expect(nextBookingStatus('Menunggu')).toBe('Terkonfirmasi');
    expect(nextBookingStatus('Terkonfirmasi')).toBe('Selesai');
    expect(nextBookingStatus('Selesai')).toBe('Menunggu');
  });
});

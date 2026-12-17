import { describe, expect, it } from 'bun:test';
import {
  formatDateKey,
  formatIdr,
  normalizeLabel,
  parseFlexibleDate,
  parseLocalizedNumber
} from '../parsers';
import { detectColumns } from '../columnDetect';
import { buildRecapReport } from '../analyzer';
import { createKedaiKopiSample, createTokoOnlineSample } from '../samples';
import { buildWhatsAppSummary } from '../exporters';

describe('parsers', () => {
  it('parses Indonesian and US currency formats accurately', () => {
    expect(parseLocalizedNumber('Rp 25.000')).toBe(25000);
    expect(parseLocalizedNumber('Rp 1.250.000,50')).toBe(1250000.5);
    expect(parseLocalizedNumber('1,250.50')).toBe(1250.5);
    expect(parseLocalizedNumber('(15.000)')).toBe(-15000);
    expect(parseLocalizedNumber(42000)).toBe(42000);
    expect(parseLocalizedNumber('')).toBeNull();
    expect(parseLocalizedNumber('bukan angka')).toBeNull();
  });

  it('parses flexible dates including ISO, DD/MM/YYYY, and Indonesian month names', () => {
    const d1 = parseFlexibleDate('2026-12-14');
    expect(d1 && formatDateKey(d1)).toBe('2026-12-14');

    const d2 = parseFlexibleDate('05/12/2026');
    expect(d2 && formatDateKey(d2)).toBe('2026-12-05');

    const d3 = parseFlexibleDate('12 Des 2026');
    expect(d3 && formatDateKey(d3)).toBe('2026-12-12');

    expect(parseFlexibleDate('')).toBeNull();
  });

  it('normalizes messy labels while keeping short uppercase acronyms', () => {
    expect(normalizeLabel('  es kopi susu   gula aren ')).toBe('Es Kopi Susu Gula Aren');
    expect(normalizeLabel('ES KOPI SUSU GULA AREN')).toBe('Es Kopi Susu Gula Aren');
    expect(normalizeLabel('QRIS')).toBe('QRIS');
  });

  it('formats IDR cleanly without em dashes', () => {
    expect(formatIdr(2860000)).toBe('Rp 2.860.000');
    expect(formatIdr(-5000)).toBe('-Rp 5.000');
  });
});

describe('columnDetect & analyzer', () => {
  it('auto-detects Indonesian and English headers without double-assigning total/unitPrice', () => {
    const map1 = detectColumns(['Tanggal', 'Produk', 'Kategori', 'Qty', 'Total']);
    expect(map1).toEqual({
      date: 0,
      product: 1,
      category: 2,
      qty: 3,
      total: 4,
      unitPrice: null,
      status: null
    });

    const map2 = detectColumns(['Tanggal', 'Produk', 'Channel', 'Qty', 'Harga Satuan', 'Status']);
    expect(map2).toEqual({
      date: 0,
      product: 1,
      category: 2,
      qty: 3,
      total: null,
      unitPrice: 4,
      status: 5
    });
  });

  it('cleans duplicates, blank rows, TOTAL row, and messy casing in Kedai Kopi sample', () => {
    const sample = createKedaiKopiSample();
    const mapping = detectColumns(sample.headers);
    const report = buildRecapReport(sample, mapping, {
      removeDuplicates: true,
      normalizeLabels: true,
      skipBlankAndSummary: true,
      excludeCancelled: true
    });

    expect(report.rawRowCount).toBe(48);
    expect(report.duplicateCount).toBe(3);
    expect(report.blankOrSummaryCount).toBe(2);
    expect(report.totalTransactions).toBe(43);
    expect(report.products[0].name).toBe('Es Kopi Susu Gula Aren');
    expect(report.totalRevenue).toBeGreaterThan(2500000);
    expect(report.peakPeriod?.key).toBe('2026-12-13');
  });

  it('computes Qty * Harga Satuan and filters cancelled orders in Toko Online sample', () => {
    const sample = createTokoOnlineSample();
    const mapping = detectColumns(sample.headers);
    const report = buildRecapReport(sample, mapping, {
      removeDuplicates: true,
      normalizeLabels: true,
      skipBlankAndSummary: true,
      excludeCancelled: true
    });

    expect(report.duplicateCount).toBe(2);
    expect(report.cancelledCount).toBe(4);
    expect(report.totalTransactions).toBe(16);
    expect(report.categories.length).toBe(3);
    expect(report.totalRevenue).toBeGreaterThan(2000000);

    const wa = buildWhatsAppSummary(report, 'Rekap Toko Kain & Craft');
    expect(wa).toContain('Total Omzet:');
    expect(wa).not.toContain('\u2014');
  });
});

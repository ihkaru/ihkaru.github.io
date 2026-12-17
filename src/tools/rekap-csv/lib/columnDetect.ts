import type { ColumnMapping } from '../types';

function findMatchingIndex(
  headers: string[],
  keywords: string[],
  used: Set<number>
): number | null {
  const normalized = headers.map((h) => h.trim().toLowerCase());

  // Pass 1: exact match
  for (let i = 0; i < normalized.length; i++) {
    if (used.has(i)) continue;
    if (keywords.includes(normalized[i])) {
      used.add(i);
      return i;
    }
  }

  // Pass 2: substring match
  for (let i = 0; i < normalized.length; i++) {
    if (used.has(i)) continue;
    if (keywords.some((kw) => normalized[i].includes(kw))) {
      used.add(i);
      return i;
    }
  }

  return null;
}

/**
 * Automatically maps common Indonesian & English spreadsheet headers to analytics roles.
 */
export function detectColumns(headers: string[]): ColumnMapping {
  const used = new Set<number>();

  const date = findMatchingIndex(
    headers,
    ['tanggal', 'tgl', 'date', 'waktu', 'created_at', 'order_date', 'hari'],
    used
  );
  const total = findMatchingIndex(
    headers,
    ['total', 'omzet', 'subtotal', 'sub_total', 'nominal', 'amount', 'pendapatan', 'bayar', 'grand_total'],
    used
  );
  const unitPrice = findMatchingIndex(
    headers,
    ['harga satuan', 'harga', 'price', 'unit price', 'unit_price', 'tarif'],
    used
  );
  const qty = findMatchingIndex(
    headers,
    ['qty', 'jumlah', 'kuantitas', 'quantity', 'pcs', 'unit', 'item_qty'],
    used
  );
  const product = findMatchingIndex(
    headers,
    ['produk', 'product', 'item', 'menu', 'nama barang', 'barang', 'layanan', 'jasa', 'deskripsi', 'nama'],
    used
  );
  const category = findMatchingIndex(
    headers,
    ['kategori', 'category', 'channel', 'platform', 'sumber', 'metode', 'pembayaran', 'grup'],
    used
  );
  const status = findMatchingIndex(
    headers,
    ['status', 'keterangan', 'state', 'kondisi'],
    used
  );

  return { date, product, total, qty, unitPrice, category, status };
}

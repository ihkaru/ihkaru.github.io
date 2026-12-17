import type { RawTable } from '../types';

/**
 * 48-row realistic coffee shop dataset containing 3 exact duplicates,
 * 3 messy casing/whitespace labels, and 1 trailing summary TOTAL row.
 */
export function createKedaiKopiSample(): RawTable {
  const headers = ['Tanggal', 'Produk', 'Kategori', 'Qty', 'Total'];
  const rows: unknown[][] = [
    ['2026-12-01', 'Es Kopi Susu Gula Aren', 'Kopi', 2, 'Rp 44.000'],
    ['2026-12-01', 'Americano Dingin', 'Kopi', 1, 'Rp 20.000'],
    ['2026-12-01', 'Croissant Mentega', 'Pastry', 2, 'Rp 48.000'],
    ['2026-12-02', 'es kopi susu gula aren ', 'Kopi', 3, 'Rp 66.000'],
    ['2026-12-02', 'Matcha Latte', 'Non-Kopi', 1, 'Rp 26.000'],
    ['2026-12-02', 'Matcha Latte', 'Non-Kopi', 1, 'Rp 26.000'], // Duplicate #1
    ['2026-12-03', 'Es Kopi Susu Gula Aren', 'Kopi', 4, 'Rp 88.000'],
    ['2026-12-03', 'Kopi Tubruk Gayo', 'Kopi', 2, 'Rp 36.000'],
    ['2026-12-03', 'Banana Bread', 'Pastry', 1, 'Rp 22.000'],
    ['2026-12-04', 'ES KOPI SUSU GULA AREN', 'kopi', 2, 'Rp 44.000'],
    ['2026-12-04', 'Cokelat Klasik', 'Non-Kopi', 2, 'Rp 48.000'],
    ['2026-12-05', 'Es Kopi Susu Gula Aren', 'Kopi', 5, 'Rp 110.000'],
    ['2026-12-05', 'Croissant Mentega', 'Pastry', 3, 'Rp 72.000'],
    ['2026-12-05', 'Americano Dingin', 'Kopi', 2, 'Rp 40.000'],
    ['2026-12-06', 'Es Kopi Susu Gula Aren', 'Kopi', 6, 'Rp 132.000'],
    ['2026-12-06', 'Es Kopi Susu Gula Aren', 'Kopi', 6, 'Rp 132.000'], // Duplicate #2
    ['2026-12-06', 'Matcha Latte', 'Non-Kopi', 3, 'Rp 78.000'],
    ['2026-12-06', 'Croissant Mentega', 'Pastry', 4, 'Rp 96.000'],
    ['2026-12-07', 'Es Kopi Susu Gula Aren', 'Kopi', 4, 'Rp 88.000'],
    ['2026-12-07', 'Cokelat Klasik', 'Non-Kopi', 2, 'Rp 48.000'],
    ['2026-12-07', 'Banana Bread', 'Pastry', 2, 'Rp 44.000'],
    ['2026-12-08', 'Americano Dingin', 'Kopi', 3, 'Rp 60.000'],
    ['2026-12-08', 'Kopi Tubruk Gayo', 'Kopi', 2, 'Rp 36.000'],
    ['2026-12-09', 'Es Kopi Susu Gula Aren', 'Kopi', 3, 'Rp 66.000'],
    ['2026-12-09', 'Matcha Latte', 'Non-Kopi', 2, 'Rp 52.000'],
    ['2026-12-10', 'Croissant Mentega', 'Pastry', 2, 'Rp 48.000'],
    ['2026-12-10', 'Es Kopi Susu Gula Aren', 'Kopi', 4, 'Rp 88.000'],
    ['2026-12-10', 'Cokelat Klasik', 'Non-Kopi', 1, 'Rp 24.000'],
    ['2026-12-11', 'Americano Dingin', 'Kopi', 3, 'Rp 60.000'],
    ['2026-12-11', 'Es Kopi Susu Gula Aren', 'Kopi', 5, 'Rp 110.000'],
    ['2026-12-11', 'Banana Bread', 'Pastry', 2, 'Rp 44.000'],
    ['2026-12-12', 'Es Kopi Susu Gula Aren', 'Kopi', 7, 'Rp 154.000'],
    ['2026-12-12', 'Matcha Latte', 'Non-Kopi', 3, 'Rp 78.000'],
    ['2026-12-12', 'Croissant Mentega', 'Pastry', 5, 'Rp 120.000'],
    ['2026-12-12', 'Croissant Mentega', 'Pastry', 5, 'Rp 120.000'], // Duplicate #3
    ['2026-12-13', 'Es Kopi Susu Gula Aren', 'Kopi', 8, 'Rp 176.000'],
    ['2026-12-13', 'Americano Dingin', 'Kopi', 4, 'Rp 80.000'],
    ['2026-12-13', 'Cokelat Klasik', 'Non-Kopi', 3, 'Rp 72.000'],
    ['2026-12-13', 'Kopi Tubruk Gayo', 'Kopi', 3, 'Rp 54.000'],
    ['2026-12-14', 'Es Kopi Susu Gula Aren', 'Kopi', 5, 'Rp 110.000'],
    ['2026-12-14', 'Matcha Latte', 'Non-Kopi', 2, 'Rp 52.000'],
    ['2026-12-14', 'Banana Bread', 'Pastry', 3, 'Rp 66.000'],
    ['2026-12-14', 'Americano Dingin', 'Kopi', 2, 'Rp 40.000'],
    ['2026-12-14', 'Cokelat Klasik', 'Non-Kopi', 2, 'Rp 48.000'],
    ['2026-12-14', 'Kopi Tubruk Gayo', 'Kopi', 1, 'Rp 18.000'],
    ['2026-12-14', 'Croissant Mentega', 'Pastry', 2, 'Rp 48.000'],
    ['', '', '', '', ''], // Blank separator
    ['TOTAL', '', '', 126, 'Rp 2.860.000'] // Summary row
  ];

  return {
    fileName: 'contoh-kedai-kopi-senja-des2026.csv',
    sheetNames: [],
    headers,
    rows
  };
}

/**
 * Online shop export without a Total column (computes Qty * Harga Satuan),
 * containing 2 duplicates and 4 Dibatalkan rows.
 */
export function createTokoOnlineSample(): RawTable {
  const headers = ['Tanggal', 'Produk', 'Channel', 'Qty', 'Harga Satuan', 'Status'];
  const rows: unknown[][] = [
    ['01/12/2026', 'Tote Bag Kanvas Polos', 'Shopee', 3, 'Rp 45.000', 'Selesai'],
    ['01/12/2026', 'Dompet Kartu Kulit Sintetis', 'Tokopedia', 2, 'Rp 35.000', 'Selesai'],
    ['02/12/2026', 'Tote Bag Kanvas Polos', 'WhatsApp', 5, 'Rp 45.000', 'Selesai'],
    ['02/12/2026', 'Pouch Kosmetik Linen', 'Shopee', 2, 'Rp 28.000', 'Dibatalkan'],
    ['03/12/2026', 'Tote Bag Kanvas Polos', 'Shopee', 4, 'Rp 45.000', 'Selesai'],
    ['04/12/2026', 'Pouch Kosmetik Linen', 'Tokopedia', 3, 'Rp 28.000', 'Selesai'],
    ['04/12/2026', 'Pouch Kosmetik Linen', 'Tokopedia', 3, 'Rp 28.000', 'Selesai'], // Duplicate #1
    ['05/12/2026', 'Apron Barista Katun', 'WhatsApp', 2, 'Rp 85.000', 'Selesai'],
    ['06/12/2026', 'Tote Bag Kanvas Polos', 'Shopee', 6, 'Rp 45.000', 'Selesai'],
    ['06/12/2026', 'Dompet Kartu Kulit Sintetis', 'Shopee', 1, 'Rp 35.000', 'Dibatalkan'],
    ['07/12/2026', 'Apron Barista Katun', 'Tokopedia', 2, 'Rp 85.000', 'Selesai'],
    ['08/12/2026', 'Pouch Kosmetik Linen', 'WhatsApp', 4, 'Rp 28.000', 'Selesai'],
    ['09/12/2026', 'Tote Bag Kanvas Polos', 'Tokopedia', 3, 'Rp 45.000', 'Selesai'],
    ['10/12/2026', 'Dompet Kartu Kulit Sintetis', 'WhatsApp', 4, 'Rp 35.000', 'Selesai'],
    ['10/12/2026', 'Apron Barista Katun', 'Shopee', 1, 'Rp 85.000', 'Dibatalkan'],
    ['11/12/2026', 'Tote Bag Kanvas Polos', 'Shopee', 5, 'Rp 45.000', 'Selesai'],
    ['12/12/2026', 'Pouch Kosmetik Linen', 'Shopee', 6, 'Rp 28.000', 'Selesai'],
    ['12/12/2026', 'Pouch Kosmetik Linen', 'Shopee', 6, 'Rp 28.000', 'Selesai'], // Duplicate #2
    ['13/12/2026', 'Apron Barista Katun', 'WhatsApp', 3, 'Rp 85.000', 'Selesai'],
    ['14/12/2026', 'Tote Bag Kanvas Polos', 'WhatsApp', 4, 'Rp 45.000', 'Selesai'],
    ['15/12/2026', 'Dompet Kartu Kulit Sintetis', 'Tokopedia', 2, 'Rp 35.000', 'Dibatalkan'],
    ['16/12/2026', 'Tote Bag Kanvas Polos', 'Shopee', 5, 'Rp 45.000', 'Selesai']
  ];

  return {
    fileName: 'contoh-toko-kain-craft-des2026.csv',
    sheetNames: [],
    headers,
    rows
  };
}

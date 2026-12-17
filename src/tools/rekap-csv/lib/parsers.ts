const MONTH_MAP: Record<string, number> = {
  jan: 0,
  januari: 0,
  january: 0,
  feb: 1,
  februari: 1,
  february: 1,
  mar: 2,
  maret: 2,
  march: 2,
  apr: 3,
  april: 3,
  mei: 4,
  may: 4,
  jun: 5,
  juni: 5,
  june: 5,
  jul: 6,
  juli: 6,
  july: 6,
  agu: 7,
  ags: 7,
  agustus: 7,
  aug: 7,
  august: 7,
  sep: 8,
  sept: 8,
  september: 8,
  okt: 9,
  oktober: 9,
  oct: 9,
  october: 9,
  nov: 10,
  november: 10,
  des: 11,
  desember: 11,
  dec: 11,
  december: 11
};

const SHORT_MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

const SUMMARY_EXACT = new Set([
  'total',
  'grand total',
  'subtotal',
  'sub total',
  'jumlah',
  'jumlah total',
  'jumlah keseluruhan',
  'total keseluruhan',
  'total omzet',
  'total penjualan'
]);

const CANCEL_TOKENS = ['batal', 'dibatalkan', 'cancel', 'cancelled', 'canceled', 'refund', 'void', 'gagal', 'retur'];

/**
 * Parses Indonesian ("Rp 1.250.000,50", "Rp 25.000") and US ("1,250.50") numeric strings.
 */
export function parseLocalizedNumber(raw: unknown): number | null {
  if (typeof raw === 'number') {
    return Number.isFinite(raw) ? raw : null;
  }
  if (raw === null || raw === undefined) return null;

  let text = String(raw).trim();
  if (!text) return null;

  let negative = false;
  if (text.startsWith('(') && text.endsWith(')')) {
    negative = true;
    text = text.slice(1, -1).trim();
  } else if (text.startsWith('-')) {
    negative = true;
    text = text.slice(1).trim();
  }

  text = text.replace(/^(rp|idr|\$|usd)\s*/i, '').replace(/\s+/g, '');
  text = text.replace(/[^0-9.,]/g, '');
  if (!text) return null;

  const hasDot = text.includes('.');
  const hasComma = text.includes(',');

  let normalized = text;
  if (hasDot && hasComma) {
    // Whichever appears last is the decimal separator
    if (text.lastIndexOf(',') > text.lastIndexOf('.')) {
      normalized = text.replace(/\./g, '').replace(',', '.');
    } else {
      normalized = text.replace(/,/g, '');
    }
  } else if (hasComma) {
    const parts = text.split(',');
    if (parts.length === 2 && parts[1].length <= 2) {
      normalized = `${parts[0]}.${parts[1]}`;
    } else {
      normalized = text.replace(/,/g, '');
    }
  } else if (hasDot) {
    const parts = text.split('.');
    // Treat 1.250 or 1.250.000 as Indonesian thousand separators
    if (parts.length > 2 || (parts.length === 2 && parts[1].length === 3 && parts[0].length <= 3)) {
      normalized = text.replace(/\./g, '');
    }
  }

  const parsed = Number(normalized);
  if (!Number.isFinite(parsed)) return null;
  return negative ? -parsed : parsed;
}

/**
 * Parses Date objects, Excel serial numbers, ISO dates, DD/MM/YYYY, and "12 Des 2026".
 */
export function parseFlexibleDate(raw: unknown): Date | null {
  if (raw instanceof Date) {
    return Number.isNaN(raw.getTime()) ? null : raw;
  }
  if (typeof raw === 'number' && Number.isFinite(raw) && raw > 20000 && raw < 80000) {
    // Excel epoch (1899-12-30 UTC)
    const utcMs = Math.round((raw - 25569) * 86400 * 1000);
    const d = new Date(utcMs);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  if (raw === null || raw === undefined) return null;

  const text = String(raw).trim();
  if (!text) return null;

  // ISO YYYY-MM-DD (optionally with time)
  const isoMatch = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T\s].*)?$/);
  if (isoMatch) {
    return makeValidUtcDate(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3]));
  }

  // DD/MM/YYYY or DD-MM-YYYY
  const dmyMatch = text.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})(?:\s.*)?$/);
  if (dmyMatch) {
    const first = Number(dmyMatch[1]);
    const second = Number(dmyMatch[2]);
    const year = Number(dmyMatch[3]);
    // If second > 12, assume MM/DD/YYYY; otherwise DD/MM/YYYY (Indonesian standard)
    const month = second > 12 ? first - 1 : second - 1;
    const day = second > 12 ? second : first;
    return makeValidUtcDate(year, month, day);
  }

  // "12 Des 2026" or "12 Desember 2026"
  const namedMatch = text.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (namedMatch) {
    const month = MONTH_MAP[namedMatch[2].toLowerCase()];
    if (month !== undefined) {
      return makeValidUtcDate(Number(namedMatch[3]), month, Number(namedMatch[1]));
    }
  }

  return null;
}

function makeValidUtcDate(year: number, monthIndex: number, day: number): Date | null {
  if (year < 1990 || year > 2100 || monthIndex < 0 || monthIndex > 11 || day < 1 || day > 31) {
    return null;
  }
  const d = new Date(Date.UTC(year, monthIndex, day));
  if (d.getUTCFullYear() !== year || d.getUTCMonth() !== monthIndex || d.getUTCDate() !== day) {
    return null;
  }
  return d;
}

export function formatDateKey(d: Date): string {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatShortDate(key: string): string {
  const parts = key.split('-');
  if (parts.length === 2) {
    const m = Number(parts[1]) - 1;
    return `${SHORT_MONTHS_ID[m] ?? parts[1]} ${parts[0]}`;
  }
  if (parts.length === 3) {
    const m = Number(parts[1]) - 1;
    return `${Number(parts[2])} ${SHORT_MONTHS_ID[m] ?? parts[1]}`;
  }
  return key;
}

export function formatIdr(value: number): string {
  const rounded = Math.round(value);
  const sign = rounded < 0 ? '-' : '';
  const absFormatted = Math.abs(rounded)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${sign}Rp ${absFormatted}`;
}

export function normalizeLabel(raw: unknown): string {
  const collapsed = String(raw ?? '')
    .trim()
    .replace(/\s+/g, ' ');
  if (!collapsed) return '';

  const isAllUpperPhrase = collapsed === collapsed.toUpperCase() && collapsed.includes(' ');

  return collapsed
    .split(' ')
    .map((word) => {
      // Preserve intentional short uppercase acronyms when not part of an all-caps phrase
      if (!isAllUpperPhrase && word.length <= 4 && word === word.toUpperCase() && /[A-Z]/.test(word)) {
        return word;
      }
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(' ');
}

export function isSummaryRowLabel(text: string): boolean {
  const clean = text.trim().toLowerCase().replace(/[:\-]+$/g, '').trim();
  return SUMMARY_EXACT.has(clean);
}

export function isCancelledStatus(text: string): boolean {
  const clean = text.trim().toLowerCase();
  if (!clean) return false;
  return CANCEL_TOKENS.some((tok) => clean.includes(tok));
}

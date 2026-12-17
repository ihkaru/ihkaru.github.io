export type ThemeMode = 'light' | 'dark';

export type LoadState =
  | { status: 'empty' }
  | { status: 'loading'; fileName: string }
  | { status: 'error'; message: string; fileName?: string }
  | { status: 'ready' };

export interface RawTable {
  fileName: string;
  sheetName?: string;
  sheetNames: string[];
  headers: string[];
  rows: unknown[][];
}

export interface ColumnMapping {
  date: number | null;
  product: number | null;
  total: number | null;
  qty: number | null;
  unitPrice: number | null;
  category: number | null;
  status: number | null;
}

export interface CleaningOptions {
  removeDuplicates: boolean;
  normalizeLabels: boolean;
  skipBlankAndSummary: boolean;
  excludeCancelled: boolean;
}

export interface CleanRow {
  rowNumber: number;
  dateKey: string | null;
  dateLabel: string;
  product: string;
  category: string;
  qty: number;
  amount: number;
  status: string;
}

export type DropReason = 'blank' | 'summary' | 'duplicate' | 'cancelled' | 'invalid-amount';

export interface DroppedRow {
  rowNumber: number;
  reason: DropReason;
  preview: string;
}

export interface ProductSummary {
  name: string;
  transactions: number;
  units: number;
  revenue: number;
  sharePct: number;
}

export interface CategorySummary {
  name: string;
  transactions: number;
  units: number;
  revenue: number;
  sharePct: number;
}

export interface PeriodBucket {
  key: string;
  label: string;
  revenue: number;
  transactions: number;
  units: number;
}

export interface RecapReport {
  rawRowCount: number;
  cleanRows: CleanRow[];
  droppedRows: DroppedRow[];
  duplicateCount: number;
  cancelledCount: number;
  blankOrSummaryCount: number;
  invalidAmountCount: number;
  cleanedLabelCount: number;
  totalRevenue: number;
  totalTransactions: number;
  totalUnits: number;
  averageOrderValue: number;
  dateRange: { start: string; end: string } | null;
  granularity: 'day' | 'month';
  periods: PeriodBucket[];
  peakPeriod: PeriodBucket | null;
  products: ProductSummary[];
  categories: CategorySummary[];
}

import type {
  CategorySummary,
  CleanRow,
  CleaningOptions,
  ColumnMapping,
  DroppedRow,
  PeriodBucket,
  ProductSummary,
  RawTable,
  RecapReport
} from '../types';
import {
  formatDateKey,
  formatShortDate,
  isCancelledStatus,
  isSummaryRowLabel,
  normalizeLabel,
  parseFlexibleDate,
  parseLocalizedNumber
} from './parsers';

function cellText(row: unknown[], index: number | null): string {
  if (index === null || index < 0 || index >= row.length) return '';
  const v = row[index];
  return v === null || v === undefined ? '' : String(v).trim();
}

function buildRowSignature(row: unknown[]): string {
  return row.map((c) => String(c ?? '').trim().toLowerCase()).join('|');
}

function rowPreview(row: unknown[]): string {
  return row
    .map((c) => String(c ?? '').trim())
    .filter(Boolean)
    .slice(0, 4)
    .join(' · ')
    .slice(0, 90);
}

/**
 * Pure O(N + K log K) spreadsheet cleaning & aggregation engine.
 */
export function buildRecapReport(
  table: RawTable,
  mapping: ColumnMapping,
  options: CleaningOptions
): RecapReport {
  const cleanRows: CleanRow[] = [];
  const droppedRows: DroppedRow[] = [];
  const seenSignatures = new Set<string>();

  let duplicateCount = 0;
  let cancelledCount = 0;
  let blankOrSummaryCount = 0;
  let invalidAmountCount = 0;
  let cleanedLabelCount = 0;

  let totalRevenue = 0;
  let totalUnits = 0;

  const productMap = new Map<string, { transactions: number; units: number; revenue: number }>();
  const categoryMap = new Map<string, { transactions: number; units: number; revenue: number }>();
  const dayMap = new Map<string, { revenue: number; transactions: number; units: number }>();

  for (let i = 0; i < table.rows.length; i++) {
    const row = table.rows[i];
    const rowNumber = i + 2; // 1-based sheet row after header

    const nonEmptyCount = row.filter((c) => String(c ?? '').trim() !== '').length;
    if (options.skipBlankAndSummary && nonEmptyCount === 0) {
      blankOrSummaryCount++;
      droppedRows.push({ rowNumber, reason: 'blank', preview: '(baris kosong)' });
      continue;
    }

    const rawDateVal = mapping.date !== null ? row[mapping.date] : undefined;
    const rawProduct = cellText(row, mapping.product);
    const rawCategory = cellText(row, mapping.category);
    const rawStatus = cellText(row, mapping.status);

    if (
      options.skipBlankAndSummary &&
      (isSummaryRowLabel(rawProduct) || isSummaryRowLabel(cellText(row, 0)))
    ) {
      blankOrSummaryCount++;
      droppedRows.push({ rowNumber, reason: 'summary', preview: rowPreview(row) || 'TOTAL' });
      continue;
    }

    if (options.excludeCancelled && rawStatus && isCancelledStatus(rawStatus)) {
      cancelledCount++;
      droppedRows.push({ rowNumber, reason: 'cancelled', preview: rowPreview(row) });
      continue;
    }

    if (options.removeDuplicates) {
      const sig = buildRowSignature(row);
      if (seenSignatures.has(sig)) {
        duplicateCount++;
        droppedRows.push({ rowNumber, reason: 'duplicate', preview: rowPreview(row) });
        continue;
      }
      seenSignatures.add(sig);
    }

    const parsedQty = mapping.qty !== null ? parseLocalizedNumber(row[mapping.qty]) : null;
    const qty = parsedQty !== null && parsedQty > 0 ? parsedQty : 1;

    let amount = mapping.total !== null ? parseLocalizedNumber(row[mapping.total]) : null;
    if (amount === null && mapping.unitPrice !== null) {
      const unitPrice = parseLocalizedNumber(row[mapping.unitPrice]);
      if (unitPrice !== null) {
        amount = unitPrice * qty;
      }
    }

    if (amount === null) {
      invalidAmountCount++;
      droppedRows.push({ rowNumber, reason: 'invalid-amount', preview: rowPreview(row) });
      continue;
    }

    let product = rawProduct || 'Tanpa Nama Produk';
    if (options.normalizeLabels && rawProduct) {
      const normalized = normalizeLabel(rawProduct);
      if (normalized !== rawProduct) cleanedLabelCount++;
      product = normalized;
    }

    let category = rawCategory;
    if (options.normalizeLabels && rawCategory) {
      const normalizedCat = normalizeLabel(rawCategory);
      if (normalizedCat !== rawCategory) cleanedLabelCount++;
      category = normalizedCat;
    }

    const parsedDate = parseFlexibleDate(rawDateVal);
    const dateKey = parsedDate ? formatDateKey(parsedDate) : null;
    const dateLabel = dateKey ? formatShortDate(dateKey) : String(rawDateVal ?? '-').trim() || '-';

    cleanRows.push({
      rowNumber,
      dateKey,
      dateLabel,
      product,
      category,
      qty,
      amount,
      status: rawStatus
    });

    totalRevenue += amount;
    totalUnits += qty;

    const pEntry = productMap.get(product) ?? { transactions: 0, units: 0, revenue: 0 };
    pEntry.transactions += 1;
    pEntry.units += qty;
    pEntry.revenue += amount;
    productMap.set(product, pEntry);

    if (category) {
      const cEntry = categoryMap.get(category) ?? { transactions: 0, units: 0, revenue: 0 };
      cEntry.transactions += 1;
      cEntry.units += qty;
      cEntry.revenue += amount;
      categoryMap.set(category, cEntry);
    }

    if (dateKey) {
      const dEntry = dayMap.get(dateKey) ?? { revenue: 0, transactions: 0, units: 0 };
      dEntry.revenue += amount;
      dEntry.transactions += 1;
      dEntry.units += qty;
      dayMap.set(dateKey, dEntry);
    }
  }

  const totalTransactions = cleanRows.length;
  const averageOrderValue = totalTransactions > 0 ? totalRevenue / totalTransactions : 0;

  const products: ProductSummary[] = Array.from(productMap.entries())
    .map(([name, v]) => ({
      name,
      transactions: v.transactions,
      units: v.units,
      revenue: v.revenue,
      sharePct: totalRevenue > 0 ? (v.revenue / totalRevenue) * 100 : 0
    }))
    .sort((a, b) => b.revenue - a.revenue);

  const categories: CategorySummary[] = Array.from(categoryMap.entries())
    .map(([name, v]) => ({
      name,
      transactions: v.transactions,
      units: v.units,
      revenue: v.revenue,
      sharePct: totalRevenue > 0 ? (v.revenue / totalRevenue) * 100 : 0
    }))
    .sort((a, b) => b.revenue - a.revenue);

  const sortedDays = Array.from(dayMap.keys()).sort();
  const dateRange =
    sortedDays.length > 0
      ? {
          start: formatShortDate(sortedDays[0]),
          end: formatShortDate(sortedDays[sortedDays.length - 1])
        }
      : null;

  const granularity: 'day' | 'month' = sortedDays.length > 31 ? 'month' : 'day';
  let periods: PeriodBucket[];

  if (granularity === 'day') {
    periods = sortedDays.map((key) => {
      const d = dayMap.get(key)!;
      return {
        key,
        label: formatShortDate(key),
        revenue: d.revenue,
        transactions: d.transactions,
        units: d.units
      };
    });
  } else {
    const monthMap = new Map<string, { revenue: number; transactions: number; units: number }>();
    for (const dayKey of sortedDays) {
      const monthKey = dayKey.slice(0, 7);
      const d = dayMap.get(dayKey)!;
      const mEntry = monthMap.get(monthKey) ?? { revenue: 0, transactions: 0, units: 0 };
      mEntry.revenue += d.revenue;
      mEntry.transactions += d.transactions;
      mEntry.units += d.units;
      monthMap.set(monthKey, mEntry);
    }
    periods = Array.from(monthMap.keys())
      .sort()
      .map((key) => {
        const m = monthMap.get(key)!;
        return {
          key,
          label: formatShortDate(key),
          revenue: m.revenue,
          transactions: m.transactions,
          units: m.units
        };
      });
  }

  let peakPeriod: PeriodBucket | null = null;
  for (const p of periods) {
    if (!peakPeriod || p.revenue > peakPeriod.revenue) {
      peakPeriod = p;
    }
  }

  return {
    rawRowCount: table.rows.length,
    cleanRows,
    droppedRows,
    duplicateCount,
    cancelledCount,
    blankOrSummaryCount,
    invalidAmountCount,
    cleanedLabelCount,
    totalRevenue,
    totalTransactions,
    totalUnits,
    averageOrderValue,
    dateRange,
    granularity,
    periods,
    peakPeriod,
    products,
    categories
  };
}

import type { RecapReport } from '../types';
import { formatIdr } from './parsers';

function safeFileSlug(title: string): string {
  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'rekap-penjualan'
  );
}

function escapeCsvCell(val: unknown): string {
  const str = String(val ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Generates a clean, emoji-free, em-dash-free WhatsApp summary string.
 */
export function buildWhatsAppSummary(report: RecapReport, reportTitle: string): string {
  const periodText = report.dateRange
    ? `${report.dateRange.start} - ${report.dateRange.end}`
    : 'Semua baris';

  const topProducts = report.products
    .slice(0, 5)
    .map(
      (p, idx) =>
        `${idx + 1}. ${p.name}: ${formatIdr(p.revenue)} (${p.units} unit, ${p.sharePct.toFixed(1)}%)`
    );

  const lines = [
    `*${reportTitle}*`,
    `Periode: ${periodText}`,
    '',
    `Total Omzet: *${formatIdr(report.totalRevenue)}*`,
    `Transaksi Bersih: ${report.totalTransactions} transaksi`,
    `Rata-rata/Transaksi: ${formatIdr(report.averageOrderValue)}`,
    `Total Unit Terjual: ${report.totalUnits} unit`
  ];

  if (topProducts.length > 0) {
    lines.push('', '*Produk Teratas:*', ...topProducts);
  }

  if (report.droppedRows.length > 0 || report.cleanedLabelCount > 0) {
    lines.push(
      '',
      `Catatan Pembersihan: ${report.rawRowCount} baris dibaca, ${report.duplicateCount} duplikat dihapus, ${report.droppedRows.length - report.duplicateCount} baris tidak valid/batal diabaikan.`
    );
  }

  return lines.join('\n');
}

/**
 * Downloads cleaned rows as UTF-8 CSV with BOM for instant Excel compatibility.
 */
export function exportCleanCsv(report: RecapReport, reportTitle: string): void {
  const header = ['Tanggal', 'Produk', 'Kategori', 'Qty', 'Total', 'Status'];
  const rows = report.cleanRows.map((r) => [
    r.dateKey ?? r.dateLabel,
    r.product,
    r.category || '-',
    r.qty,
    Math.round(r.amount),
    r.status || '-'
  ]);

  const csvContent =
    '\uFEFF' +
    [header, ...rows].map((row) => row.map((cell) => escapeCsvCell(cell)).join(',')).join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${safeFileSlug(reportTitle)}-bersih.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Lazy-loads jsPDF + jsPDF-AutoTable and exports a crisp A4 vector PDF report.
 */
export async function exportReportPdf(
  report: RecapReport,
  reportTitle: string,
  sourceFileName: string
): Promise<void> {
  const [{ jsPDF }, autoTableMod] = await Promise.all([
    import('jspdf'),
    import('jspdf-autotable')
  ]);
  const autoTable = autoTableMod.default;

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 14;

  // Top pine editorial bar
  doc.setFillColor(27, 67, 50);
  doc.rect(0, 0, pageWidth, 4, 'F');

  doc.setTextColor(22, 21, 19);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.text(reportTitle || 'Rekap Laporan Penjualan', margin, 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(82, 77, 70);
  const periodText = report.dateRange
    ? `${report.dateRange.start} - ${report.dateRange.end}`
    : 'Seluruh baris valid';
  const generatedAt = new Date().toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
  doc.text(`Periode: ${periodText}  |  Sumber: ${sourceFileName}  |  Dibuat: ${generatedAt}`, margin, 22);

  // KPI Table
  autoTable(doc, {
    startY: 27,
    margin: { left: margin, right: margin },
    head: [['Total Omzet', 'Transaksi Bersih', 'Rata-rata / Transaksi', 'Total Unit']],
    body: [
      [
        formatIdr(report.totalRevenue),
        `${report.totalTransactions}`,
        formatIdr(report.averageOrderValue),
        `${report.totalUnits}`
      ]
    ],
    theme: 'grid',
    headStyles: { fillColor: [27, 67, 50], textColor: 255, fontSize: 9 },
    bodyStyles: { fontSize: 10.5, fontStyle: 'bold', textColor: [22, 21, 19] }
  });

  const afterKpiY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 5;
  doc.setFontSize(8.5);
  doc.setTextColor(82, 77, 70);
  doc.text(
    `Ringkasan Pembersihan: ${report.rawRowCount} baris dibaca, ${report.duplicateCount} duplikat dihapus, ${report.droppedRows.length - report.duplicateCount} baris kosong/total/batal diabaikan.`,
    margin,
    afterKpiY
  );

  // Product Breakdown
  autoTable(doc, {
    startY: afterKpiY + 5,
    margin: { left: margin, right: margin },
    head: [['No', 'Produk / Item (Top 25)', 'Transaksi', 'Unit', 'Total Omzet', 'Porsi']],
    body: report.products.slice(0, 25).map((p, idx) => [
      idx + 1,
      p.name,
      p.transactions,
      p.units,
      formatIdr(p.revenue),
      `${p.sharePct.toFixed(1)}%`
    ]),
    theme: 'striped',
    headStyles: { fillColor: [22, 21, 19], textColor: 255, fontSize: 8.5 },
    bodyStyles: { fontSize: 8.5, textColor: [22, 21, 19] },
    columnStyles: {
      0: { cellWidth: 10 },
      2: { halign: 'right' },
      3: { halign: 'right' },
      4: { halign: 'right' },
      5: { halign: 'right' }
    }
  });

  let nextY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 7;

  // Category Breakdown if present
  if (report.categories.length > 0) {
    autoTable(doc, {
      startY: nextY,
      margin: { left: margin, right: margin },
      head: [['Kategori / Channel', 'Transaksi', 'Unit', 'Total Omzet', 'Porsi']],
      body: report.categories.map((c) => [
        c.name,
        c.transactions,
        c.units,
        formatIdr(c.revenue),
        `${c.sharePct.toFixed(1)}%`
      ]),
      theme: 'grid',
      headStyles: { fillColor: [154, 52, 18], textColor: 255, fontSize: 8.5 },
      bodyStyles: { fontSize: 8.5, textColor: [22, 21, 19] },
      columnStyles: {
        1: { halign: 'right' },
        2: { halign: 'right' },
        3: { halign: 'right' },
        4: { halign: 'right' }
      }
    });
    nextY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 7;
  }

  // Period Breakdown if present
  if (report.periods.length > 0) {
    autoTable(doc, {
      startY: nextY,
      margin: { left: margin, right: margin },
      head: [[report.granularity === 'day' ? 'Tanggal' : 'Bulan', 'Transaksi', 'Unit', 'Total Omzet']],
      body: report.periods.slice(0, 31).map((p) => [p.label, p.transactions, p.units, formatIdr(p.revenue)]),
      theme: 'striped',
      headStyles: { fillColor: [27, 67, 50], textColor: 255, fontSize: 8.5 },
      bodyStyles: { fontSize: 8.5, textColor: [22, 21, 19] },
      columnStyles: {
        1: { halign: 'right' },
        2: { halign: 'right' },
        3: { halign: 'right' }
      }
    });
  }

  // Page footer on all pages
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFontSize(8);
    doc.setTextColor(120, 113, 108);
    doc.text(
      `Dibuat lokal di browser via ihkaru.github.io/tools/rekap-csv/ (tanpa upload server)  |  Hal ${p}/${totalPages}`,
      margin,
      doc.internal.pageSize.getHeight() - 8
    );
  }

  doc.save(`${safeFileSlug(reportTitle)}-laporan.pdf`);
}

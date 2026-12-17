import Papa from 'papaparse';
import type { RawTable } from '../types';

export const MAX_FILE_BYTES = 15 * 1024 * 1024; // 15 MB

function extractHeaderAndRows(matrix: unknown[][], fileName: string, sheetNames: string[], sheetName?: string): RawTable {
  const firstHeaderIdx = matrix.findIndex(
    (row) => Array.isArray(row) && row.some((c) => String(c ?? '').trim() !== '')
  );

  if (firstHeaderIdx === -1) {
    throw new Error('File kosong atau tidak memiliki baris data yang dapat dibaca.');
  }

  const rawHeaderRow = matrix[firstHeaderIdx];
  const headers = rawHeaderRow.map((cell, idx) => {
    const label = String(cell ?? '').trim();
    return label || `Kolom ${idx + 1}`;
  });

  const rows = matrix.slice(firstHeaderIdx + 1);
  if (rows.length === 0) {
    throw new Error('File hanya berisi baris judul kolom tanpa baris transaksi.');
  }

  return {
    fileName,
    sheetName,
    sheetNames,
    headers,
    rows
  };
}

/**
 * Loads .csv, .tsv, .txt, or .xlsx files entirely inside the browser.
 */
export async function loadSpreadsheetFile(file: File, requestedSheet?: string): Promise<RawTable> {
  if (file.size === 0) {
    throw new Error('File berukuran 0 byte dan tidak dapat diproses.');
  }
  if (file.size > MAX_FILE_BYTES) {
    throw new Error('Ukuran file melebihi batas aman 15 MB untuk pemrosesan langsung di browser.');
  }

  const lowerName = file.name.toLowerCase();

  if (lowerName.endsWith('.xlsx')) {
    const mod = await import('read-excel-file/browser');
    const readXlsxFile = mod.default;
    const sheets = await readXlsxFile(file);
    if (!sheets || sheets.length === 0) {
      throw new Error('Workbook Excel tidak memiliki sheet yang terbaca.');
    }
    const sheetNames = sheets.map((s) => s.sheet);
    const chosen = requestedSheet
      ? sheets.find((s) => s.sheet === requestedSheet) ?? sheets[0]
      : sheets[0];

    return extractHeaderAndRows(chosen.data as unknown[][], file.name, sheetNames, chosen.sheet);
  }

  if (lowerName.endsWith('.csv') || lowerName.endsWith('.tsv') || lowerName.endsWith('.txt')) {
    const rawText = await file.text();
    const text = rawText.replace(/^\uFEFF/, '');
    const parsed = Papa.parse<unknown[]>(text, {
      skipEmptyLines: false,
      delimitersToGuess: [',', ';', '\t', '|']
    });

    if (parsed.errors.length > 0 && parsed.data.length === 0) {
      throw new Error(`Format CSV gagal dibaca: ${parsed.errors[0].message}`);
    }

    return extractHeaderAndRows(parsed.data, file.name, []);
  }

  throw new Error('Format file belum didukung. Gunakan file .csv, .xlsx, .tsv, atau .txt.');
}

/** Escapes a single CSV field according to RFC 4180. */
function escapeCsvField(value: unknown): string {
  const str = value == null ? '' : String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/** Downloads an array of flat records as a UTF-8 CSV file. */
export function downloadCsv<T extends object>(
  filename: string,
  rows: readonly T[],
  headers?: { key: keyof T; label: string }[],
): void {
  if (rows.length === 0) return;

  const columns =
    headers ??
    (Object.keys(rows[0]) as (keyof T)[]).map((key) => ({
      key,
      label: String(key),
    }));

  const headerLine = columns.map((col) => escapeCsvField(col.label)).join(',');
  const bodyLines = rows.map((row) =>
    columns.map((col) => escapeCsvField(row[col.key])).join(','),
  );

  const csvContent = [headerLine, ...bodyLines].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename.endsWith('.csv') ? filename : `${filename}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

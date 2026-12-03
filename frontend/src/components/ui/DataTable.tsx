import { useMemo, useState } from 'react';
import {
  ArrowsDownUp,
  CaretDown,
  CaretLeft,
  CaretRight,
  CaretUp,
  DownloadSimple,
  MagnifyingGlass,
} from '@phosphor-icons/react';
import type { ColumnDef, SortDirection } from '../../types/table';
import { cn } from '../../utils/cn';
import { downloadCsv } from '../../utils/csvExport';
import { Button } from './Button';
import { EmptyState } from './States';

interface DataTableProps<T extends object> {
  data: readonly T[];
  columns: readonly ColumnDef<T>[];
  rowKey: (row: T) => string;
  searchPlaceholder?: string;
  exportFilename?: string;
  pageSize?: number;
}

/** Lightweight reusable table primitive with Phosphor sort indicators and CSV export. */
export function DataTable<T extends object>({
  data,
  columns,
  rowKey,
  searchPlaceholder = 'Filter rows...',
  exportFilename = 'lumina-export.csv',
  pageSize = 6,
}: DataTableProps<T>) {
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState<(keyof T & string) | null>(null);
  const [sortDir, setSortDir] = useState<SortDirection>(null);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [...data];
    return data.filter((row) =>
      columns.some((col) => {
        const val = row[col.key];
        return val != null && String(val).toLowerCase().includes(q);
      }),
    );
  }, [data, columns, query]);

  const sorted = useMemo(() => {
    if (!sortKey || !sortDir) return filtered;
    return [...filtered].sort((a, b) => {
      const av = String(a[sortKey] ?? '');
      const bv = String(b[sortKey] ?? '');
      const cmp = av.localeCompare(bv, undefined, { numeric: true });
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [filtered, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = sorted.slice((safePage - 1) * pageSize, safePage * pageSize);

  function handleSort(key: keyof T & string) {
    if (sortKey !== key) {
      setSortKey(key);
      setSortDir('asc');
    } else if (sortDir === 'asc') {
      setSortDir('desc');
    } else {
      setSortKey(null);
      setSortDir(null);
    }
    setPage(1);
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:max-w-xs">
          <MagnifyingGlass
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            aria-label={searchPlaceholder}
            placeholder={searchPlaceholder}
            className="h-9 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] pr-3 pl-9 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
          />
        </div>

        <Button
          variant="outline"
          size="sm"
          leftIcon={<DownloadSimple className="h-3.5 w-3.5" aria-hidden="true" />}
          disabled={sorted.length === 0}
          onClick={() => downloadCsv(exportFilename, sorted)}
        >
          Export CSV ({sorted.length})
        </Button>
      </div>

      {paginated.length === 0 ? (
        <EmptyState
          title="No matching rows found"
          description={
            query
              ? `No records matched "${query}". Clear your search query to inspect all rows.`
              : 'There are currently no records in this table.'
          }
          actionLabel={query ? 'Reset filter' : undefined}
          onAction={query ? () => setQuery('') : undefined}
        />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/50">
                {columns.map((col) => {
                  const isSorted = sortKey === col.key;
                  return (
                    <th
                      key={col.key}
                      scope="col"
                      className={cn(
                        'px-4 py-3 font-semibold text-[var(--text-secondary)]',
                        col.align === 'right' && 'text-right',
                        col.align === 'center' && 'text-center',
                      )}
                    >
                      {col.sortable ? (
                        <button
                          type="button"
                          onClick={() => handleSort(col.key)}
                          className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        >
                          {col.header}
                          {isSorted && sortDir === 'asc' ? (
                            <CaretUp className="h-3 w-3" aria-hidden="true" />
                          ) : isSorted && sortDir === 'desc' ? (
                            <CaretDown className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <ArrowsDownUp
                              className="h-3 w-3 opacity-50"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      ) : (
                        col.header
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {paginated.map((row) => (
                <tr
                  key={rowKey(row)}
                  className="transition-colors hover:bg-[var(--bg-subtle)]/45"
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={cn(
                        'px-4 py-3 text-[var(--text-primary)]',
                        col.align === 'right' && 'text-right',
                        col.align === 'center' && 'text-center',
                      )}
                    >
                      {col.render ? col.render(row) : String(row[col.key] ?? '')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
        <span className="tabular-nums">
          Showing {(safePage - 1) * pageSize + (paginated.length > 0 ? 1 : 0)}
          {' - '}
          {(safePage - 1) * pageSize + paginated.length} of {sorted.length}{' '}
          entries
        </span>
        <div className="flex items-center gap-1.5">
          <Button
            variant="outline"
            size="xs"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
          >
            <CaretLeft className="h-3 w-3" aria-hidden="true" />
            Prev
          </Button>
          <span className="tabular-nums px-2 font-medium text-[var(--text-secondary)]">
            {safePage} / {totalPages}
          </span>
          <Button
            variant="outline"
            size="xs"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            aria-label="Next page"
          >
            Next
            <CaretRight className="h-3 w-3" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}

import { useMemo, useState } from 'react';
import {
  columnVisibilityFeature,
  createColumnHelper,
  createPaginatedRowModel,
  createSortedRowModel,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  tableFeatures,
  useTable,
  type ColumnVisibilityState,
  type PaginationState,
  type RowSelectionState,
  type SortingState,
} from '@tanstack/react-table';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowsDownUp,
  CaretDown,
  CaretLeft,
  CaretRight,
  CaretUp,
  CheckCircle,
  Columns,
  DownloadSimple,
  MagnifyingGlass,
  Trash,
} from '@phosphor-icons/react';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { SegmentedTabs } from '../components/ui/SegmentedTabs';
import { EmptyState } from '../components/ui/States';
import { useToast } from '../context/ToastContext';
import { useWorkspaceData } from '../context/WorkspaceDataContext';
import type { WorkItem } from '../types/workspace';
import { downloadCsv } from '../utils/csvExport';

type StatusFilterTab = 'all' | 'working' | 'completed' | 'backlog';

const features = tableFeatures({
  columnVisibilityFeature,
  rowSelectionFeature,
  rowSortingFeature,
  rowPaginationFeature,
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric },
});

const helper = createColumnHelper<typeof features, WorkItem>();

/** Enterprise DataGrid powered by @tanstack/react-table v9 with tree-shaken features. */
export function TablesPage() {
  const { workItems, openWorkItem, bulkUpdateStatus, bulkDelete } =
    useWorkspaceData();
  const { pushToast } = useToast();

  const [statusFilter, setStatusFilter] = useState<StatusFilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sorting, setSorting] = useState<SortingState>([]);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [columnVisibility, setColumnVisibility] =
    useState<ColumnVisibilityState>({});
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 7,
  });
  const [colMenuOpen, setColMenuOpen] = useState(false);

  const filteredData = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return workItems.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.project.toLowerCase().includes(q) ||
        item.assignee.toLowerCase().includes(q)
      );
    });
  }, [workItems, statusFilter, searchQuery]);

  const columns = useMemo(
    () =>
      helper.columns([
        helper.display({
          id: 'select',
          enableSorting: false,
          enableHiding: false,
          header: ({ table }) => (
            <input
              type="checkbox"
              aria-label="Select all rows"
              checked={table.getIsAllPageRowsSelected()}
              onChange={table.getToggleAllPageRowsSelectedHandler()}
              className="h-3.5 w-3.5 rounded accent-blue-500"
            />
          ),
          cell: ({ row }) => (
            <input
              type="checkbox"
              aria-label={`Select ${row.original.code}`}
              checked={row.getIsSelected()}
              onChange={row.getToggleSelectedHandler()}
              className="h-3.5 w-3.5 rounded accent-blue-500"
            />
          ),
        }),
        helper.accessor('code', {
          header: 'ID',
          sortFn: 'alphanumeric',
          cell: ({ row }) => (
            <button
              type="button"
              onClick={() => openWorkItem(row.original.id)}
              className="font-mono-code text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline"
            >
              {row.original.code}
            </button>
          ),
        }),
        helper.accessor('title', {
          header: 'Work Item',
          sortFn: 'alphanumeric',
          cell: ({ row }) => (
            <button
              type="button"
              onClick={() => openWorkItem(row.original.id)}
              className="max-w-md truncate text-left text-[13px] font-medium text-[var(--text-primary)] hover:underline"
            >
              {row.original.title}
            </button>
          ),
        }),
        helper.accessor('project', {
          header: 'Module',
          sortFn: 'alphanumeric',
          cell: ({ row }) => (
            <span className="text-xs text-[var(--text-secondary)]">
              {row.original.project}
            </span>
          ),
        }),
        helper.accessor('assignee', {
          header: 'Assignee',
          sortFn: 'alphanumeric',
          cell: ({ row }) => (
            <span className="inline-flex items-center gap-2 text-xs">
              <Avatar
                initials={row.original.assigneeInitials}
                name={row.original.assignee}
                size="xs"
              />
              <span>{row.original.assignee}</span>
            </span>
          ),
        }),
        helper.accessor('priority', {
          header: 'Priority',
          sortFn: 'alphanumeric',
          cell: ({ row }) => (
            <Badge
              tone={
                row.original.priority === 'urgent'
                  ? 'danger'
                  : row.original.priority === 'high'
                    ? 'warning'
                    : 'neutral'
              }
            >
              {row.original.priority}
            </Badge>
          ),
        }),
        helper.accessor('status', {
          header: 'Status',
          sortFn: 'alphanumeric',
          cell: ({ row }) => (
            <Badge
              tone={
                row.original.status === 'completed'
                  ? 'success'
                  : row.original.status === 'working'
                    ? 'info'
                    : 'neutral'
              }
              withDot
            >
              {row.original.status.replace('_', ' ')}
            </Badge>
          ),
        }),
        helper.accessor('dueDate', {
          header: 'Due',
          sortFn: 'alphanumeric',
          cell: ({ row }) => (
            <span className="tabular-nums text-xs text-[var(--text-muted)]">
              {row.original.dueDate}
            </span>
          ),
        }),
      ]),
    [openWorkItem],
  );

  const table = useTable({
    features,
    data: filteredData,
    columns,
    getRowId: (row) => row.id,
    enableRowSelection: true,
    state: {
      sorting,
      rowSelection,
      columnVisibility,
      pagination,
    },
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
  });

  const selectedIds = Object.keys(rowSelection).filter((k) => rowSelection[k]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
            Tables &amp; Enterprise DataGrid
          </h1>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Powered by TanStack Table v9 with multi-sort, column visibility, row selection, and CSV export.
          </p>
        </div>

        <SegmentedTabs
          ariaLabel="Filter table status"
          value={statusFilter}
          onChange={(v) => {
            setStatusFilter(v);
            setRowSelection({});
            setPagination((p) => ({ ...p, pageIndex: 0 }));
          }}
          options={[
            { id: 'all', label: 'All', count: workItems.length },
            {
              id: 'working',
              label: 'Working',
              count: workItems.filter((w) => w.status === 'working').length,
            },
            {
              id: 'completed',
              label: 'Completed',
              count: workItems.filter((w) => w.status === 'completed').length,
            },
            {
              id: 'backlog',
              label: 'Backlog',
              count: workItems.filter((w) => w.status === 'backlog').length,
            },
          ]}
        />
      </div>

      <Card title="Interactive DataTable" surface="elevated">
        <div className="space-y-4">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="relative w-full sm:max-w-xs">
              <MagnifyingGlass
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPagination((p) => ({ ...p, pageIndex: 0 }));
                }}
                aria-label="Search rows"
                placeholder="Filter by code, title, module..."
                className="h-9 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] pr-3 pl-9 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setColMenuOpen((v) => !v)}
                  leftIcon={<Columns className="h-3.5 w-3.5" aria-hidden="true" />}
                >
                  Columns
                </Button>

                {colMenuOpen && (
                  <div className="surface-machined absolute right-0 z-20 mt-2 w-44 rounded-xl p-2.5 shadow-xl">
                    <p className="mb-1.5 px-1 text-[11px] font-semibold text-[var(--text-muted)]">
                      Visible columns
                    </p>
                    {table
                      .getAllLeafColumns()
                      .filter((col) => col.getCanHide())
                      .map((col) => (
                        <label
                          key={col.id}
                          className="flex items-center gap-2 rounded-lg px-2 py-1 text-xs text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                        >
                          <input
                            type="checkbox"
                            checked={col.getIsVisible()}
                            onChange={col.getToggleVisibilityHandler()}
                            className="h-3.5 w-3.5 accent-blue-500"
                          />
                          <span className="capitalize">{col.id}</span>
                        </label>
                      ))}
                  </div>
                )}
              </div>

              <Button
                variant="outline"
                size="sm"
                leftIcon={
                  <DownloadSimple className="h-3.5 w-3.5" aria-hidden="true" />
                }
                onClick={() => {
                  downloadCsv('lumina-datatable.csv', filteredData);
                  pushToast({
                    tone: 'success',
                    title: `Exported ${filteredData.length} rows`,
                  });
                }}
              >
                Export CSV
              </Button>
            </div>
          </div>

          {/* Table */}
          {table.getRowModel().rows.length === 0 ? (
            <EmptyState
              title="No matching rows"
              description="Clear your search query or switch status tab to inspect records."
              actionLabel="Reset filters"
              onAction={() => {
                setSearchQuery('');
                setStatusFilter('all');
              }}
            />
          ) : (
            <div className="overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  {table.getHeaderGroups().map((hg) => (
                    <tr
                      key={hg.id}
                      className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/50"
                    >
                      {hg.headers.map((header) => {
                        const sorted = header.column.getIsSorted();
                        return (
                          <th
                            key={header.id}
                            className="px-4 py-3 font-semibold text-[var(--text-secondary)]"
                          >
                            {header.isPlaceholder ? null : header.column.getCanSort() ? (
                              <button
                                type="button"
                                onClick={header.column.getToggleSortingHandler()}
                                className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]"
                              >
                                <table.FlexRender header={header} />
                                {sorted === 'asc' ? (
                                  <CaretUp className="h-3 w-3" aria-hidden="true" />
                                ) : sorted === 'desc' ? (
                                  <CaretDown className="h-3 w-3" aria-hidden="true" />
                                ) : (
                                  <ArrowsDownUp
                                    className="h-3 w-3 opacity-50"
                                    aria-hidden="true"
                                  />
                                )}
                              </button>
                            ) : (
                              <table.FlexRender header={header} />
                            )}
                          </th>
                        );
                      })}
                    </tr>
                  ))}
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {table.getRowModel().rows.map((row) => (
                    <tr
                      key={row.id}
                      className="transition-colors hover:bg-[var(--bg-subtle)]/45"
                    >
                      {row.getVisibleCells().map((cell) => (
                        <td
                          key={cell.id}
                          className="px-4 py-3 text-[var(--text-primary)]"
                        >
                          <table.FlexRender cell={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
            <span className="tabular-nums">
              {filteredData.length} total rows · Page{' '}
              {pagination.pageIndex + 1} of{' '}
              {Math.max(1, table.getPageCount())}
            </span>
            <div className="flex items-center gap-1.5">
              <Button
                variant="outline"
                size="xs"
                disabled={!table.getCanPreviousPage()}
                onClick={() => table.previousPage()}
              >
                <CaretLeft className="h-3 w-3" aria-hidden="true" />
                Prev
              </Button>
              <Button
                variant="outline"
                size="xs"
                disabled={!table.getCanNextPage()}
                onClick={() => table.nextPage()}
              >
                Next
                <CaretRight className="h-3 w-3" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Floating Bulk Action Bar */}
      <AnimatePresence>
        {selectedIds.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="surface-machined fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-2xl px-4 py-2.5 shadow-2xl"
          >
            <span className="tabular-nums text-xs font-semibold text-[var(--text-primary)]">
              {selectedIds.length} selected
            </span>
            <span className="h-4 w-px bg-[var(--border-hairline)]" />
            <Button
              variant="secondary"
              size="xs"
              leftIcon={
                <CheckCircle className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              }
              onClick={() => {
                bulkUpdateStatus(selectedIds, 'completed');
                setRowSelection({});
                pushToast({
                  tone: 'success',
                  title: `Marked ${selectedIds.length} items completed`,
                });
              }}
            >
              Mark completed
            </Button>
            <Button
              variant="secondary"
              size="xs"
              leftIcon={
                <Trash className="h-3.5 w-3.5 text-rose-500" aria-hidden="true" />
              }
              onClick={() => {
                bulkDelete(selectedIds);
                setRowSelection({});
                pushToast({
                  tone: 'info',
                  title: `Deleted ${selectedIds.length} items`,
                });
              }}
            >
              Delete
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

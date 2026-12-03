import { useState } from 'react';
import {
  ArrowsOutSimple,
  CheckCircle,
  Clock,
  FolderOpen,
  Printer,
  Receipt,
  TrendUp,
} from '@phosphor-icons/react';
import { AvatarStack } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { SegmentedTabs } from '../components/ui/SegmentedTabs';
import { useToast } from '../context/ToastContext';
import { cn } from '../utils/cn';

const SAMPLE_PROJECTS = [
  {
    id: 'p1',
    name: 'Lumina Core',
    status: 'Active',
    progress: 78,
    owner: 'Raka Pratama',
    budget: '140h / 180h',
    invoiceCode: 'INV-2026-014',
    milestones: ['True Carbon token system', 'Vite 8 CSR icon optimization', 'Cmd+K Command Palette'],
    members: [
      { initials: 'RP', name: 'Raka' },
      { initials: 'NP', name: 'Nadia' },
    ],
  },
  {
    id: 'p2',
    name: 'Enterprise RBAC',
    status: 'In Review',
    progress: 90,
    owner: 'Nadia Putri',
    budget: '72h / 80h',
    invoiceCode: 'INV-2026-015',
    milestones: ['4-tier Role Permission Matrix', 'Scoped Bearer API keys', 'Session revocation'],
    members: [
      { initials: 'NP', name: 'Nadia' },
      { initials: 'BS', name: 'Bima' },
    ],
  },
  {
    id: 'p3',
    name: 'Navigation Shell',
    status: 'Active',
    progress: 64,
    owner: 'Siti Rahma',
    budget: '51h / 80h',
    invoiceCode: 'INV-2026-016',
    milestones: ['3-level recursive treeview', '375px mobile drawer', 'Idle chunk prefetching'],
    members: [
      { initials: 'SR', name: 'Siti' },
      { initials: 'RP', name: 'Raka' },
    ],
  },
  {
    id: 'p4',
    name: 'Design System',
    status: 'On Hold',
    progress: 45,
    owner: 'Bima Santoso',
    budget: '36h / 80h',
    invoiceCode: 'INV-2026-017',
    milestones: ['WCAG AA contrast verification', 'Recharts tooltip theming', 'TanStack Table v9'],
    members: [{ initials: 'BS', name: 'Bima' }],
  },
];

/** AdminLTE Projects overview, milestone checklist, and printable Invoice statement. */
export function ProjectsPage() {
  const { pushToast } = useToast();
  const [selectedId, setSelectedId] = useState('p1');
  const active =
    SAMPLE_PROJECTS.find((p) => p.id === selectedId) ?? SAMPLE_PROJECTS[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
            Projects &amp; Statement Pages
          </h1>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Portfolio delivery progress, milestone verification, and printable statement view.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          leftIcon={<Printer className="h-3.5 w-3.5" aria-hidden="true" />}
          onClick={() =>
            pushToast({
              tone: 'info',
              title: `Prepared ${active.invoiceCode} for print`,
            })
          }
        >
          Print Statement
        </Button>
      </div>

      {/* Portfolio KPIs */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
        <div className="surface-machined flex items-center gap-3.5 rounded-2xl p-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/12 text-orange-400">
            <FolderOpen weight="duotone" className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs text-[var(--text-muted)]">Tracked Modules</p>
            <p className="tabular-nums mt-0.5 text-lg font-semibold text-[var(--text-primary)]">
              4 Active Streams
            </p>
          </div>
        </div>
        <div className="surface-machined flex items-center gap-3.5 rounded-2xl p-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-400">
            <TrendUp weight="duotone" className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs text-[var(--text-muted)]">Average Velocity</p>
            <p className="tabular-nums mt-0.5 text-lg font-semibold text-[var(--text-primary)]">
              69.2% Complete
            </p>
          </div>
        </div>
        <div className="surface-machined flex items-center gap-3.5 rounded-2xl p-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/12 text-blue-400">
            <Clock weight="duotone" className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs text-[var(--text-muted)]">Logged Allocation</p>
            <p className="tabular-nums mt-0.5 text-lg font-semibold text-[var(--text-primary)]">
              299h / 420h
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card title="Active Modules" surface="elevated" className="lg:col-span-7">
          <div className="space-y-2.5">
            {SAMPLE_PROJECTS.map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => setSelectedId(proj.id)}
                className={cn(
                  'flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors',
                  proj.id === active.id
                    ? 'border-[var(--border-strong)] bg-[var(--bg-subtle)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]',
                )}
              >
                <div className="flex items-center gap-3">
                  <FolderOpen
                    weight="duotone"
                    className="h-5 w-5 text-orange-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[13px] font-semibold text-[var(--text-primary)]">
                      {proj.name}
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      Lead: {proj.owner} · {proj.budget}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-28">
                    <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
                      <span>Progress</span>
                      <span className="tabular-nums font-semibold text-[var(--text-primary)]">
                        {proj.progress}%
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-canvas)]">
                      <div
                        className="h-full rounded-full bg-blue-500"
                        style={{ width: `${proj.progress}%` }}
                      />
                    </div>
                  </div>
                  <AvatarStack items={proj.members} />
                  <Badge
                    tone={
                      proj.status === 'Active'
                        ? 'success'
                        : proj.status === 'In Review'
                          ? 'info'
                          : 'warning'
                    }
                  >
                    {proj.status}
                  </Badge>
                </div>
              </button>
            ))}
          </div>
        </Card>

        <Card
          title={active.name}
          subtitle="Module statement & deliverables"
          headerAction={
            <Receipt className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
          }
          surface="elevated"
          className="lg:col-span-5"
        >
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
              <span className="text-[var(--text-muted)]">Lead maintainer</span>
              <span className="font-semibold text-[var(--text-primary)]">
                {active.owner}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
              <span className="text-[var(--text-muted)]">Logged / Budget</span>
              <span className="tabular-nums font-semibold text-[var(--text-primary)]">
                {active.budget}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
              <span className="text-[var(--text-muted)]">Statement ID</span>
              <span className="font-mono-code font-semibold text-[var(--text-primary)]">
                {active.invoiceCode}
              </span>
            </div>

            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
              <p className="mb-2 font-semibold text-[var(--text-primary)]">
                Key Deliverables
              </p>
              <ul className="space-y-2 text-[var(--text-secondary)]">
                {active.milestones.map((ms) => (
                  <li key={ms} className="flex items-center gap-2">
                    <CheckCircle
                      weight="fill"
                      className="h-3.5 w-3.5 shrink-0 text-emerald-500"
                      aria-hidden="true"
                    />
                    <span>{ms}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

type GalleryCategory = 'All' | 'Layouts' | 'Charts' | 'Themes' | 'Modules';

const GALLERY_ITEMS: {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  gradient: string;
  spec: string;
}[] = [
  {
    id: 'g1',
    title: 'True Carbon 3-Pane Shell',
    category: 'Layouts',
    gradient: 'from-zinc-900 via-zinc-800 to-zinc-950',
    spec: '54px rail · 236px treeview · 308px inspector',
  },
  {
    id: 'g2',
    title: 'Hatched Capacity Leader Bars',
    category: 'Charts',
    gradient: 'from-blue-950 via-zinc-900 to-zinc-950',
    spec: '45deg diagonal hatch + spring fill',
  },
  {
    id: 'g3',
    title: 'Warm Alabaster Light Mode',
    category: 'Themes',
    gradient: 'from-zinc-200 via-stone-100 to-zinc-300',
    spec: 'WCAG AA >= 5.5:1 verified',
  },
  {
    id: 'g4',
    title: 'RBAC Scope Matrix',
    category: 'Modules',
    gradient: 'from-emerald-950 via-zinc-900 to-zinc-950',
    spec: 'Granular Owner / Admin / Editor / Viewer toggles',
  },
  {
    id: 'g5',
    title: 'Cmd+K Quick Command Dialog',
    category: 'Layouts',
    gradient: 'from-zinc-900 via-indigo-950/60 to-zinc-950',
    spec: 'Keyboard arrow + Enter routing',
  },
  {
    id: 'g6',
    title: 'DnD-Kit Physics Kanban',
    category: 'Modules',
    gradient: 'from-amber-950/60 via-zinc-900 to-zinc-950',
    spec: 'Pointer + Keyboard sortable lanes',
  },
];

/** Filterable Gallery with SegmentedTabs and lightbox modal. */
export function GalleryPage() {
  const [filter, setFilter] = useState<GalleryCategory>('All');
  const [previewId, setPreviewId] = useState<string | null>(null);

  const visible =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === filter);

  const activeItem = GALLERY_ITEMS.find((g) => g.id === previewId) ?? null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
            Surface &amp; Pattern Gallery
          </h1>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Inspect Lumina architectural tokens and interactive component plates.
          </p>
        </div>

        <SegmentedTabs
          ariaLabel="Filter gallery category"
          value={filter}
          onChange={setFilter}
          options={[
            { id: 'All', label: 'All' },
            { id: 'Layouts', label: 'Layouts' },
            { id: 'Charts', label: 'Charts' },
            { id: 'Themes', label: 'Themes' },
            { id: 'Modules', label: 'Modules' },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setPreviewId(item.id)}
            className="surface-machined group overflow-hidden rounded-2xl p-1.5 text-left transition-colors hover:border-[var(--border-strong)]"
          >
            <div
              className={cn(
                'bg-micro-grid relative flex h-36 items-end justify-between rounded-xl bg-gradient-to-br p-3.5',
                item.gradient,
              )}
            >
              <span className="font-mono-code rounded-md bg-black/45 px-2 py-0.5 text-[10px] text-zinc-200 backdrop-blur-xs">
                {item.spec}
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-black/45 text-white opacity-80 transition-opacity group-hover:opacity-100">
                <ArrowsOutSimple className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
            <div className="flex items-center justify-between px-2.5 pt-3 pb-2">
              <span className="text-[13px] font-semibold text-[var(--text-primary)]">
                {item.title}
              </span>
              <Badge tone="neutral">{item.category}</Badge>
            </div>
          </button>
        ))}
      </div>

      <Modal
        open={Boolean(activeItem)}
        onClose={() => setPreviewId(null)}
        title={activeItem?.title ?? 'Preview'}
        description={
          activeItem ? `${activeItem.category} · ${activeItem.spec}` : undefined
        }
      >
        {activeItem && (
          <div
            className={cn(
              'bg-micro-grid h-56 w-full rounded-xl bg-gradient-to-br',
              activeItem.gradient,
            )}
          />
        )}
      </Modal>
    </div>
  );
}

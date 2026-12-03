import { useState } from 'react';
import {
  ArrowRight,
  BookOpenText,
  CheckCircle,
  Command,
  Copy,
  Cpu,
  FolderOpen,
  GitBranch,
  Lightning,
  LockKey,
  Palette,
  ShieldCheck,
  Sliders,
  Stack,
  Swatches,
  TerminalWindow,
  TreeStructure,
} from '@phosphor-icons/react';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { SegmentedTabs } from '../components/ui/SegmentedTabs';
import { useNavigation } from '../context/NavigationContext';
import { useToast } from '../context/ToastContext';
import { useWorkspaceData } from '../context/WorkspaceDataContext';
import type { RouteId } from '../types/navigation';
import { cn } from '../utils/cn';

type DocsTab = 'architecture' | 'tokens' | 'shortcuts';

const DESIGN_TOKENS = [
  { name: '--bg-rail', dark: '#0D0D0F', light: '#F1F1F4', role: 'Compact icon rail surface' },
  { name: '--bg-surface', dark: '#121215', light: '#FFFFFF', role: 'Sidebar, header & inspector chrome' },
  { name: '--bg-canvas', dark: '#151518', light: '#F7F7F9', role: 'Primary application stage' },
  { name: '--bg-elevated', dark: '#1B1B1F', light: '#FFFFFF', role: 'Machined 1px specular bevel cards' },
  { name: '--cta-bg', dark: '#F4F4F6', light: '#18181B', role: 'High-contrast primary action fill' },
  { name: '--accent-primary', dark: '#3B82F6', light: '#2563EB', role: 'Data series & active focus signal' },
];

const SOLID_LAYERS = [
  {
    layer: 'src/types/',
    principle: 'Interface Segregation (ISP)',
    detail: 'Narrow domain contracts (navigation, layout, workspace, table) decoupled from UI.',
  },
  {
    layer: 'src/config/navigation.config.ts',
    principle: 'Open / Closed (OCP)',
    detail: 'Declarative multi-level route & command registry; add modules without editing Sidebar.',
  },
  {
    layer: 'src/context/',
    principle: 'Single Responsibility (SRP)',
    detail: 'Focused providers (Theme, Layout, Navigation, Toast, WorkspaceData) avoid God-object re-renders.',
  },
  {
    layer: 'src/components/ui/ & charts/',
    principle: 'Liskov & Dependency Inversion',
    detail: 'Composable accessible primitives and Recharts wrappers driven purely by typed props.',
  },
];

/** Comprehensive Interactive Documentation, Token Explorer, and Architecture Guide. */
export function DocsPage() {
  const { pushToast } = useToast();
  const { setCommandPaletteOpen } = useNavigation();
  const [tab, setTab] = useState<DocsTab>('architecture');

  function copyToken(token: string) {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(`var(${token})`).catch(() => {});
    }
    pushToast({
      tone: 'info',
      title: `Copied var(${token})`,
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <BookOpenText
              weight="duotone"
              className="h-5 w-5 text-blue-400"
              aria-hidden="true"
            />
            <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
              Lumina System Documentation
            </h1>
            <Badge tone="info">v5.0</Badge>
          </div>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Clean Code &amp; SOLID blueprint, live CSS design tokens, bundle optimizations, and keyboard controls.
          </p>
        </div>

        <SegmentedTabs
          ariaLabel="Documentation sections"
          value={tab}
          onChange={setTab}
          options={[
            { id: 'architecture', label: 'Architecture & SOLID' },
            { id: 'tokens', label: 'Design Tokens' },
            { id: 'shortcuts', label: 'Shortcuts & CLI' },
          ]}
        />
      </div>

      {/* 4 Engineering Highlights */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'App Entry Payload', value: '~23 kB', note: 'Gzipped core shell chunk', icon: Lightning, color: 'text-amber-400 bg-amber-500/12' },
          { label: 'Contrast Compliance', value: 'WCAG AA', note: '5.29:1 to 17.17:1 verified', icon: Swatches, color: 'text-emerald-400 bg-emerald-500/12' },
          { label: 'Code-Split Modules', value: '16 Chunks', note: 'Idle-prefetched routes', icon: Cpu, color: 'text-blue-400 bg-blue-500/12' },
          { label: 'Icon Tree-Shaking', value: 'CSR Direct', note: 'Zero barrel index bloat', icon: Palette, color: 'text-sky-400 bg-sky-500/12' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="surface-machined flex items-center gap-3.5 rounded-2xl p-4"
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${stat.color}`}
              >
                <Icon weight="duotone" className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs text-[var(--text-muted)]">{stat.label}</p>
                <p className="tabular-nums mt-0.5 text-base font-semibold text-[var(--text-primary)]">
                  {stat.value}
                </p>
                <p className="truncate text-[11px] text-[var(--text-muted)]">
                  {stat.note}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {tab === 'architecture' && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <Card
            title="SOLID Module Boundaries"
            subtitle="Strict separation between state, config, primitives, and views"
            surface="elevated"
            className="lg:col-span-7"
          >
            <div className="space-y-3">
              {SOLID_LAYERS.map((item) => (
                <div
                  key={item.layer}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <code className="font-mono-code text-xs font-semibold text-[var(--text-primary)]">
                      {item.layer}
                    </code>
                    <Badge tone="info">{item.principle}</Badge>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <Card
            title="Performance & Bundle Architecture"
            subtitle="Why Lumina loads instantaneously in dev and production"
            surface="elevated"
            className="lg:col-span-5"
          >
            <ul className="space-y-3 text-xs leading-relaxed text-[var(--text-secondary)]">
              <li className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
                <p className="font-semibold text-[var(--text-primary)]">
                  1. Direct CSR Icon Resolution
                </p>
                <p className="mt-1 text-[var(--text-muted)]">
                  Custom Vite pre-transform maps <code>@phosphor-icons/react</code> imports directly to per-icon CSR modules, skipping 3,000+ unused icon files.
                </p>
              </li>
              <li className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
                <p className="font-semibold text-[var(--text-primary)]">
                  2. Vendor Chunk Isolation
                </p>
                <p className="mt-1 text-[var(--text-muted)]">
                  Recharts, TanStack Table v9, and dnd-kit are isolated into dedicated vendor chunks loaded only when needed and cached independently.
                </p>
              </li>
              <li className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
                <p className="font-semibold text-[var(--text-primary)]">
                  3. Idle &amp; Hover Route Prefetching
                </p>
                <p className="mt-1 text-[var(--text-muted)]">
                  Secondary modules warm up during browser idle frames so sidebar clicks feel instantaneous.
                </p>
              </li>
            </ul>
          </Card>
        </div>
      )}

      {tab === 'tokens' && (
        <Card
          title="True Carbon & Warm Alabaster Tokens"
          subtitle="Click any token card to copy its CSS variable reference"
          surface="elevated"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {DESIGN_TOKENS.map((tok) => (
              <button
                key={tok.name}
                type="button"
                onClick={() => copyToken(tok.name)}
                className="flex items-start justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-left transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="min-w-0">
                  <p className="font-mono-code text-xs font-semibold text-[var(--text-primary)]">
                    {tok.name}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {tok.role}
                  </p>
                  <p className="font-mono-code mt-2 text-[11px] text-[var(--text-muted)]">
                    Dark {tok.dark} · Light {tok.light}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-2">
                  <span
                    className="h-7 w-7 rounded-lg border border-[var(--border-strong)]"
                    style={{ backgroundColor: `var(${tok.name})` }}
                    aria-hidden="true"
                  />
                  <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>
        </Card>
      )}

      {tab === 'shortcuts' && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card
            title="Keyboard Navigation"
            subtitle="Full keyboard operability across dialogs and menus"
            headerAction={
              <Button
                variant="outline"
                size="xs"
                leftIcon={<Command className="h-3.5 w-3.5" aria-hidden="true" />}
                onClick={() => setCommandPaletteOpen(true)}
              >
                Test ⌘K
              </Button>
            }
            surface="elevated"
          >
            <div className="space-y-2.5 text-xs">
              {[
                ['Cmd / Ctrl + K', 'Open global Command Palette'],
                ['Escape', 'Dismiss active modal, slide-over drawer, or palette'],
                ['Arrow Up / Down', 'Cycle through Command Palette items'],
                ['Enter', 'Activate highlighted command or work item'],
                ['Space + Arrows', 'Keyboard drag-and-drop on Kanban cards'],
              ].map(([keys, desc]) => (
                <div
                  key={keys}
                  className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5"
                >
                  <span className="text-[var(--text-secondary)]">{desc}</span>
                  <kbd className="font-mono-code rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-primary)]">
                    {keys}
                  </kbd>
                </div>
              ))}
            </div>
          </Card>

          <Card
            title="Development & Build Scripts"
            subtitle="Standard Vite 8 + TypeScript 7 workflow"
            headerAction={
              <TerminalWindow className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
            }
            surface="elevated"
          >
            <div className="font-mono-code space-y-2.5 text-xs">
              {[
                ['npm run dev', 'Start instant HMR development server'],
                ['npm run build', 'Type-check (tsc -b) & bundle optimized chunks'],
                ['npm run lint', 'Run multi-threaded oxlint static analysis'],
                ['npm run preview', 'Preview production build locally'],
              ].map(([cmd, info]) => (
                <div
                  key={cmd}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3"
                >
                  <p className="font-semibold text-[var(--text-primary)]">
                    $ {cmd}
                  </p>
                  <p className="font-sans mt-1 text-[var(--text-muted)]">
                    {info}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

interface HierarchyMeta {
  level: 1 | 2 | 3;
  routeId: RouteId;
  code: string;
  name: string;
  scope: string;
  lead: string;
  leadInitials: string;
  quotaPct: number;
  quotaLabel: string;
  childCount: number;
  summary: string;
}

const HIERARCHY_NODES: Record<1 | 2 | 3, HierarchyMeta> = {
  1: {
    level: 1,
    routeId: 'multi-level-1',
    code: 'NS-L1-ENG',
    name: 'Engineering Division',
    scope: 'Organization Root / Level 1',
    lead: 'Muh Faiiz',
    leadInitials: 'FA',
    quotaPct: 68,
    quotaLabel: '164h / 240h allocated',
    childCount: 4,
    summary:
      'Top-level organizational unit governing global security defaults, deployment windows, and shared design tokens across all child namespaces.',
  },
  2: {
    level: 2,
    routeId: 'multi-level-2',
    code: 'NS-L2-PLAT',
    name: 'Platform Architecture',
    scope: 'Engineering Division / Level 2',
    lead: 'Raka Pratama',
    leadInitials: 'RP',
    quotaPct: 74,
    quotaLabel: '89h / 120h allocated',
    childCount: 2,
    summary:
      'Mid-tier department namespace inheriting Level 1 RBAC baselines while scoping API rate limits, CI pipelines, and database replicas.',
  },
  3: {
    level: 3,
    routeId: 'multi-level-3',
    code: 'NS-L3-EDGE',
    name: 'Edge Runtime Pod',
    scope: 'Engineering / Platform / Level 3 Leaf',
    lead: 'Nadia Putri',
    leadInitials: 'NP',
    quotaPct: 82,
    quotaLabel: '49h / 60h allocated',
    childCount: 0,
    summary:
      'Leaf execution pod inside the 3-level Lumina namespace hierarchy with granular feature flags, canary rollout rules, and isolated telemetry.',
  },
};

interface PolicyRule {
  id: string;
  name: string;
  originLevel: 1 | 2 | 3;
  description: string;
  enabled: boolean;
}

const INITIAL_POLICIES: PolicyRule[] = [
  {
    id: 'pol-1',
    name: 'Hardware MFA & Passkey Enforcement',
    originLevel: 1,
    description: 'Requires WebAuthn verification before mutating production namespaces.',
    enabled: true,
  },
  {
    id: 'pol-2',
    name: 'Automated Audit CSV Archival',
    originLevel: 1,
    description: 'Streams role & status mutations to immutable storage every 24h.',
    enabled: true,
  },
  {
    id: 'pol-3',
    name: 'Regional Staging Canary (15% Traffic)',
    originLevel: 2,
    description: 'Routes 15% of internal workspace traffic through AP-Southeast canary.',
    enabled: true,
  },
  {
    id: 'pol-4',
    name: 'Strict Sub-50ms Edge Cache Purge',
    originLevel: 3,
    description: 'Invalidates edge KV cache immediately upon schema tag updates.',
    enabled: false,
  },
];

/** Rich Enterprise Multi-Level Namespace & Policy Inheritance Explorer (Levels 1, 2, and 3). */
export function MultiLevelPage({ level }: { level: 1 | 2 | 3 }) {
  const { navigate } = useNavigation();
  const { workItems, openWorkItem } = useWorkspaceData();
  const { pushToast } = useToast();
  const [policies, setPolicies] = useState<PolicyRule[]>(INITIAL_POLICIES);

  const node = HIERARCHY_NODES[level];
  const scopedItems = workItems.slice(0, level === 1 ? 5 : level === 2 ? 4 : 3);

  function togglePolicy(id: string, name: string) {
    setPolicies((prev) =>
      prev.map((p) => (p.id === id ? { ...p, enabled: !p.enabled } : p)),
    );
    pushToast({
      tone: 'success',
      title: `Updated policy at Level ${level}`,
      description: name,
    });
  }

  return (
    <div className="space-y-6">
      {/* Header & Interactive Depth Stepper */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <TreeStructure
              weight="duotone"
              className="h-5 w-5 text-blue-400"
              aria-hidden="true"
            />
            <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
              {node.name}
            </h1>
            <Badge tone="info">Depth L{level}</Badge>
            <span className="font-mono-code rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]">
              {node.code}
            </span>
          </div>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[var(--text-muted)]">
            {node.summary}
          </p>
        </div>

        <SegmentedTabs
          ariaLabel="Switch hierarchy depth"
          value={String(level) as '1' | '2' | '3'}
          onChange={(next) =>
            navigate(`multi-level-${next}` as RouteId)
          }
          options={[
            { id: '1', label: 'Level 1 · Division' },
            { id: '2', label: 'Level 2 · Platform' },
            { id: '3', label: 'Level 3 · Edge Pod' },
          ]}
        />
      </div>

      {/* Interactive Hierarchy Path Strip */}
      <div className="surface-machined flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {([1, 2, 3] as const).map((lvl, idx) => {
            const meta = HIERARCHY_NODES[lvl];
            const isCurrent = lvl === level;
            const isAncestor = lvl < level;
            return (
              <div key={lvl} className="flex items-center gap-2">
                {idx > 0 && (
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[var(--text-muted)]"
                    aria-hidden="true"
                  />
                )}
                <button
                  type="button"
                  onClick={() => navigate(meta.routeId)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 transition-colors',
                    isCurrent
                      ? 'border-[var(--border-strong)] bg-[var(--cta-bg)] font-semibold text-[var(--cta-fg)]'
                      : isAncestor
                        ? 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                        : 'border-dashed border-[var(--border-hairline)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-secondary)]',
                  )}
                >
                  <span className="font-mono-code text-[10.5px] opacity-75">
                    L{lvl}
                  </span>
                  <span>{meta.name}</span>
                </button>
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
          <span>Namespace Lead:</span>
          <Avatar initials={node.leadInitials} name={node.lead} size="xs" />
          <span className="font-medium text-[var(--text-primary)]">
            {node.lead}
          </span>
        </div>
      </div>

      {/* 4 Depth KPIs */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        <div className="surface-machined rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span>Hierarchy Depth</span>
            <GitBranch weight="duotone" className="h-4 w-4 text-blue-400" aria-hidden="true" />
          </div>
          <p className="tabular-nums mt-2.5 text-2xl font-semibold text-[var(--text-primary)]">
            Level {level} <span className="text-sm font-normal text-[var(--text-muted)]">/ 3</span>
          </p>
          <p className="mt-1 text-[11px] text-[var(--text-muted)]">{node.scope}</p>
        </div>

        <div className="surface-machined rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span>Child Namespaces</span>
            <FolderOpen weight="duotone" className="h-4 w-4 text-amber-400" aria-hidden="true" />
          </div>
          <p className="tabular-nums mt-2.5 text-2xl font-semibold text-[var(--text-primary)]">
            {node.childCount}
          </p>
          <p className="mt-1 text-[11px] text-[var(--text-muted)]">
            {node.childCount === 0 ? 'Terminal leaf node' : 'Nested child groups'}
          </p>
        </div>

        <div className="surface-machined rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span>Active Policies</span>
            <ShieldCheck weight="duotone" className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          </div>
          <p className="tabular-nums mt-2.5 text-2xl font-semibold text-[var(--text-primary)]">
            {policies.filter((p) => p.enabled && p.originLevel <= level).length}
          </p>
          <p className="mt-1 text-[11px] text-emerald-500">
            Cascaded from L1..L{level}
          </p>
        </div>

        <div className="surface-machined rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span>Capacity Quota</span>
            <Sliders weight="duotone" className="h-4 w-4 text-sky-400" aria-hidden="true" />
          </div>
          <p className="tabular-nums mt-2.5 text-2xl font-semibold text-[var(--text-primary)]">
            {node.quotaPct}%
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
            <div
              className="h-full rounded-full bg-blue-500"
              style={{ width: `${node.quotaPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main 2-Column Content: Cascading Policy Matrix + Recursive Tree Topology & Scoped Tasks */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card
          title={`Cascading Policy & Flag Rules (L${level})`}
          subtitle="Policies defined at higher levels automatically propagate downward unless overridden"
          surface="elevated"
          headerAction={<LockKey className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />}
          className="lg:col-span-7"
        >
          <div className="space-y-2.5">
            {policies.map((pol) => {
              const isInherited = pol.originLevel < level;
              const isFutureLevel = pol.originLevel > level;
              return (
                <div
                  key={pol.id}
                  className={cn(
                    'flex items-start justify-between gap-4 rounded-xl border p-3.5 transition-colors',
                    isFutureLevel
                      ? 'border-dashed border-[var(--border-hairline)] opacity-60'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]',
                  )}
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-[var(--text-primary)]">
                        {pol.name}
                      </span>
                      <Badge
                        tone={
                          isInherited
                            ? 'neutral'
                            : pol.originLevel === level
                              ? 'info'
                              : 'warning'
                        }
                      >
                        {isInherited
                          ? `Inherited from L${pol.originLevel}`
                          : pol.originLevel === level
                            ? `Defined at L${level}`
                            : `Scoped to L${pol.originLevel}`}
                      </Badge>
                    </div>
                    <p className="text-xs text-[var(--text-muted)]">
                      {pol.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={pol.enabled}
                    aria-label={`Toggle ${pol.name}`}
                    onClick={() => togglePolicy(pol.id, pol.name)}
                    className={cn(
                      'relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors',
                      pol.enabled ? 'bg-blue-500' : 'bg-[var(--border-strong)]',
                    )}
                  >
                    <span
                      className={cn(
                        'inline-block h-4 w-4 rounded-full bg-white transition-transform',
                        pol.enabled ? 'translate-x-6' : 'translate-x-1',
                      )}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </Card>

        <div className="space-y-4 lg:col-span-5">
          <Card
            title="Lumina 3-Level Namespace Topology"
            subtitle="Click any node to jump directly to that depth"
            surface="elevated"
            headerAction={<Stack className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />}
          >
            <div className="space-y-2 text-xs">
              {([1, 2, 3] as const).map((lvl) => {
                const meta = HIERARCHY_NODES[lvl];
                const active = lvl === level;
                return (
                  <div
                    key={lvl}
                    style={{ marginLeft: `${(lvl - 1) * 18}px` }}
                    className="relative"
                  >
                    {lvl > 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 -left-3 h-px w-2.5 bg-[var(--border-strong)]"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => navigate(meta.routeId)}
                      className={cn(
                        'flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left transition-colors',
                        active
                          ? 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]',
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <CheckCircle
                          weight={active ? 'fill' : 'regular'}
                          className={cn(
                            'h-4 w-4',
                            active ? 'text-blue-400' : 'text-[var(--text-muted)]',
                          )}
                          aria-hidden="true"
                        />
                        <span className="font-medium">
                          Level {lvl} · {meta.name}
                        </span>
                      </span>
                      <span className="font-mono-code text-[10.5px] text-[var(--text-muted)]">
                        {meta.code}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card
            title={`Scoped Work Items (${scopedItems.length})`}
            subtitle="Click any item to inspect in slide-over drawer"
            surface="elevated"
          >
            <ul className="divide-y divide-[var(--border-hairline)] text-xs">
              {scopedItems.map((item) => (
                <li key={item.id} className="py-2.5 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => openWorkItem(item.id)}
                    className="flex w-full items-center justify-between gap-2 text-left hover:underline"
                  >
                    <span className="truncate font-medium text-[var(--text-primary)]">
                      <span className="font-mono-code mr-1.5 text-[11px] text-[var(--text-muted)]">
                        {item.code}
                      </span>
                      {item.title}
                    </span>
                    <Avatar
                      initials={item.assigneeInitials}
                      name={item.assignee}
                      size="xs"
                    />
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-[var(--border-hairline)] pt-3">
              <Button
                variant="outline"
                size="xs"
                onClick={() => navigate('kanban')}
                className="w-full"
              >
                Open in Kanban Board
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

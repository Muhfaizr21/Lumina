import { useMemo, useState } from 'react';
import {
  CaretDown,
  FunnelSimple,
  Lightning,
  MagnifyingGlass,
  Plus,
  SidebarSimple,
  X,
} from '@phosphor-icons/react';
import { SIDEBAR_SECTIONS } from '../../config/navigation.config';
import { useLayout } from '../../context/LayoutContext';
import {
  useNavigation,
  type LabelFilter,
} from '../../context/NavigationContext';
import { useToast } from '../../context/ToastContext';
import type { NavItemConfig } from '../../types/navigation';
import { cn } from '../../utils/cn';
import { LuminaLogo } from './LuminaLogo';
import { SidebarTreeItem } from './SidebarTreeItem';

function filterNavItems(
  items: readonly NavItemConfig[],
  query: string,
): NavItemConfig[] {
  if (!query) return [...items];
  const q = query.toLowerCase();
  const result: NavItemConfig[] = [];

  for (const item of items) {
    const matchedSelf = item.label.toLowerCase().includes(q);
    const filteredChildren = item.children
      ? filterNavItems(item.children, query)
      : [];

    if (matchedSelf || filteredChildren.length > 0) {
      result.push({
        ...item,
        children: matchedSelf ? item.children : filteredChildren,
      });
    }
  }
  return result;
}

const LABELS: { id: LabelFilter; label: string; dotClass: string }[] = [
  { id: 'important', label: 'Important', dotClass: 'bg-rose-500' },
  { id: 'warning', label: 'Warning', dotClass: 'bg-amber-500' },
  { id: 'info', label: 'Informational', dotClass: 'bg-sky-500' },
];

interface SidebarProps {
  onOpenNewWorkItem: () => void;
}

/** Refined secondary workspace sidebar with Phosphor icons, live filter, and sprint meter. */
export function Sidebar({ onOpenNewWorkItem }: SidebarProps) {
  const { config, toggleSidebar, setMobileSidebarOpen } = useLayout();
  const { activeLabelFilter, setActiveLabelFilter, navigate } = useNavigation();
  const { pushToast } = useToast();
  const [menuQuery, setMenuQuery] = useState('');
  const [searchVisible, setSearchVisible] = useState(false);
  const [collapsedSections, setCollapsedSections] = useState<
    Record<string, boolean>
  >({});

  const filteredSections = useMemo(() => {
    const q = menuQuery.trim();
    return SIDEBAR_SECTIONS.map((section) => ({
      ...section,
      items: filterNavItems(section.items, q),
    })).filter((section) => section.items.length > 0);
  }, [menuQuery]);

  function toggleSection(id: string) {
    setCollapsedSections((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function handleLabelClick(filter: LabelFilter, label: string) {
    const next = activeLabelFilter === filter ? 'all' : filter;
    setActiveLabelFilter(next);
    navigate('dashboard-v1');
    pushToast({
      tone: 'info',
      title:
        next === 'all'
          ? 'Label filter cleared'
          : `Filtered workspace by "${label}"`,
    });
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[var(--bg-surface)]">
      <div className="flex h-14 items-center justify-between border-b border-[var(--border-hairline)] px-4">
        <div className="flex items-center gap-2.5">
          <LuminaLogo size={24} className="rounded-lg md:hidden" />
          <span className="text-[14px] font-semibold tracking-tight text-[var(--text-primary)]">
            Lumina
          </span>
          <span className="font-mono-code rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-1.5 py-0 text-[10px] text-[var(--text-muted)]">
            v5.0
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setSearchVisible((v) => !v)}
            aria-label="Toggle menu filter"
            title="Filter sidebar"
            className={cn(
              'flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]',
              (searchVisible || menuQuery) &&
                'bg-[var(--bg-subtle)] text-[var(--text-primary)]',
            )}
          >
            <FunnelSimple className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={toggleSidebar}
            aria-label="Collapse sidebar"
            className="hidden h-7 w-7 items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] md:inline-flex"
          >
            <SidebarSimple className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] md:hidden"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="space-y-2 px-3 pt-3 pb-1.5">
        <button
          type="button"
          onClick={() => {
            onOpenNewWorkItem();
            setMobileSidebarOpen(false);
          }}
          className="surface-machined flex h-9 w-full items-center gap-2 rounded-xl px-3 text-left text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
        >
          <Plus className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
          <span>New work item</span>
        </button>

        {(searchVisible || menuQuery) && (
          <div className="relative">
            <MagnifyingGlass
              className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={menuQuery}
              onChange={(e) => setMenuQuery(e.target.value)}
              aria-label="Filter navigation menu"
              placeholder="Filter menu..."
              className="h-8 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] pr-2.5 pl-8 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
          </div>
        )}
      </div>

      <nav
        aria-label="Main navigation"
        className="lumina-scroll flex-1 space-y-4 overflow-y-auto px-3 py-2"
      >
        {filteredSections.map((section) => {
          const isCollapsed = collapsedSections[section.id] && !menuQuery;
          return (
            <div key={section.id}>
              {section.title && (
                <button
                  type="button"
                  onClick={() =>
                    section.collapsible && toggleSection(section.id)
                  }
                  aria-expanded={!isCollapsed}
                  className="mb-1 flex w-full items-center justify-between px-2 py-1 text-[10.5px] font-semibold tracking-wider text-[var(--text-muted)] uppercase hover:text-[var(--text-secondary)]"
                >
                  <span>{section.title}</span>
                  {section.collapsible && (
                    <CaretDown
                      className={cn(
                        'h-3 w-3 transition-transform',
                        isCollapsed && '-rotate-90',
                      )}
                      aria-hidden="true"
                    />
                  )}
                </button>
              )}

              {!isCollapsed && (
                <ul className="space-y-0.5">
                  {section.items.map((item) => (
                    <SidebarTreeItem
                      key={item.id}
                      item={item}
                      onSelectLeaf={() => setMobileSidebarOpen(false)}
                    />
                  ))}
                </ul>
              )}
            </div>
          );
        })}

        <div>
          <p className="mb-1 px-2 py-1 text-[10.5px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            Labels
          </p>
          <ul className="space-y-0.5">
            {LABELS.map((lbl) => {
              const selected = activeLabelFilter === lbl.id;
              return (
                <li key={lbl.id}>
                  <button
                    type="button"
                    onClick={() => handleLabelClick(lbl.id, lbl.label)}
                    className={cn(
                      'flex h-8 w-full items-center gap-2.5 rounded-lg px-2.5 text-[12.5px] transition-colors',
                      selected
                        ? 'bg-[var(--bg-subtle)] font-medium text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]/55 hover:text-[var(--text-primary)]',
                    )}
                  >
                    <span
                      className={cn('h-2 w-2 rounded-full', lbl.dotClass)}
                      aria-hidden="true"
                    />
                    <span>{lbl.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Bottom Sprint Meter Card */}
      <div className="border-t border-[var(--border-hairline)] p-3">
        <div className="surface-machined rounded-xl p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
              <Lightning
                weight="fill"
                className="h-3.5 w-3.5 text-amber-400"
                aria-hidden="true"
              />
              Ends in 6 days
            </span>
            <span className="rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
              Sprint 14
            </span>
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-sky-400"
              style={{ width: '71%' }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
            <span>WIB (UTC+7)</span>
            <button
              type="button"
              onClick={() => navigate('layout-options')}
              className="font-medium text-[var(--text-primary)] hover:underline"
            >
              Configure
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {config.sidebarOpen && config.preset !== 'top-nav' && (
        <aside
          aria-label="Workspace sidebar"
          className="hidden w-[236px] shrink-0 border-r border-[var(--border-hairline)] md:block"
        >
          {sidebarContent}
        </aside>
      )}

      {config.mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            onClick={() => setMobileSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
            aria-hidden="true"
          />
          <aside
            aria-label="Mobile navigation drawer"
            className="relative z-10 h-full w-72 max-w-[85vw] border-r border-[var(--border-hairline)] shadow-2xl"
          >
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}

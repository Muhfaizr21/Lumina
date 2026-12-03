import { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Desktop,
  DownloadSimple,
  List,
  MagnifyingGlass,
  Moon,
  ShareNetwork,
  SidebarSimple,
  Sun,
  UserPlus,
} from '@phosphor-icons/react';
import { getBreadcrumbs } from '../../config/navigation.config';
import { useLayout } from '../../context/LayoutContext';
import { useNavigation } from '../../context/NavigationContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { useWorkspaceData } from '../../context/WorkspaceDataContext';
import { cn } from '../../utils/cn';
import { downloadCsv } from '../../utils/csvExport';
import { Button } from '../ui/Button';
import { LuminaLogo } from './LuminaLogo';

interface TopNavbarProps {
  onOpenInviteModal: () => void;
  inspectorVisible: boolean;
  onToggleInspector: () => void;
}

/** Refined global header bar matching Tessera proportions with Cmd+K, Export, Share, and Alabaster Invite CTA. */
export function TopNavbar({
  onOpenInviteModal,
  inspectorVisible,
  onToggleInspector,
}: TopNavbarProps) {
  const { activeRoute, navigate, openLanding, setCommandPaletteOpen } =
    useNavigation();
  const { config, toggleSidebar, setMobileSidebarOpen } = useLayout();
  const { mode, cycleTheme } = useTheme();
  const { pushToast } = useToast();
  const { workItems, activities } = useWorkspaceData();
  const [notifOpen, setNotifOpen] = useState(false);

  const breadcrumbs = getBreadcrumbs(activeRoute);

  const ThemeIcon = mode === 'dark' ? Moon : mode === 'light' ? Sun : Desktop;
  const themeLabel =
    mode === 'dark' ? 'Dark' : mode === 'light' ? 'Light' : 'Auto';

  function handleExport() {
    downloadCsv('lumina-work-items.csv', workItems);
    pushToast({
      tone: 'success',
      title: 'Workspace exported',
      description: `Downloaded ${workItems.length} work items as CSV.`,
    });
  }

  function handleShare() {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    pushToast({
      tone: 'info',
      title: 'Workspace link copied',
      description: 'Ready to share with your team.',
    });
  }

  return (
    <header
      className={cn(
        'z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 sm:px-5',
        config.fixedHeader && 'sticky top-0',
      )}
    >
      <div className="flex shrink-0 items-center gap-2 sm:min-w-0 sm:shrink">
        <button
          type="button"
          onClick={() => setMobileSidebarOpen(true)}
          aria-label="Open navigation menu"
          className="inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] md:hidden"
        >
          <List className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Menu</span>
        </button>

        {!config.sidebarOpen && config.preset !== 'top-nav' && (
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label="Expand sidebar"
            title="Expand sidebar"
            className="hidden h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] md:inline-flex"
          >
            <SidebarSimple className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

        {config.preset === 'top-nav' && (
          <button
            type="button"
            onClick={() => navigate('dashboard-v1')}
            className="mr-2 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]"
          >
            <LuminaLogo size={24} />
            <span>Lumina</span>
          </button>
        )}

        <nav
          aria-label="Breadcrumb"
          className="hidden items-center gap-1.5 truncate text-[12.5px] sm:flex"
        >
          {breadcrumbs.map((seg, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <span key={seg.label} className="flex items-center gap-1.5">
                {idx > 0 && (
                  <span className="text-[var(--text-muted)]/60" aria-hidden="true">
                    /
                  </span>
                )}
                {seg.routeId && !isLast ? (
                  <button
                    type="button"
                    onClick={() => navigate(seg.routeId!)}
                    className="text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    {seg.label}
                  </button>
                ) : (
                  <span
                    className={cn(
                      isLast
                        ? 'font-medium text-[var(--text-primary)]'
                        : 'text-[var(--text-muted)]',
                    )}
                  >
                    {seg.label}
                  </span>
                )}
              </span>
            );
          })}
        </nav>

        {config.preset === 'top-nav' && (
          <div className="hidden items-center gap-1 pl-3 lg:flex">
            {(
              [
                ['dashboard-v1', 'Workspace'],
                ['kanban', 'Kanban'],
                ['tables', 'Tables'],
                ['charts', 'Charts'],
                ['layout-options', 'Layouts'],
              ] as const
            ).map(([route, label]) => (
              <button
                key={route}
                type="button"
                onClick={() => navigate(route)}
                className={cn(
                  'rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                  activeRoute === route
                    ? 'bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                )}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => setCommandPaletteOpen(true)}
        aria-label="Open command search (Cmd+K)"
        className="flex h-9 min-w-0 flex-1 max-w-sm items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-secondary)]"
      >
        <span className="flex min-w-0 items-center gap-2 truncate">
          <MagnifyingGlass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">Search tasks, docs, views...</span>
        </span>
        <kbd className="font-mono-code hidden shrink-0 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)] sm:inline-block">
          ⌘K
        </kbd>
      </button>

      <div className="flex shrink-0 items-center gap-1.5">
        <Button
          variant="outline"
          size="sm"
          onClick={openLanding}
          aria-label="Kembali ke Landing Page"
          title="Kembali ke Landing Page"
          leftIcon={<ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />}
        >
          <span className="hidden md:inline">Landing</span>
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={cycleTheme}
          aria-label={`Switch theme (current: ${themeLabel})`}
          title={`Theme: ${themeLabel}`}
          leftIcon={<ThemeIcon className="h-3.5 w-3.5" aria-hidden="true" />}
        >
          <span className="hidden lg:inline">{themeLabel}</span>
        </Button>

        <div className="relative">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-expanded={notifOpen}
            aria-label="Notifications"
            className="px-2.5"
          >
            <Bell className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums text-[11px] font-semibold">
              {activities.length}
            </span>
          </Button>

          {notifOpen && (
            <div
              role="region"
              aria-label="Recent notifications"
              className="surface-machined absolute right-0 mt-2 w-80 rounded-2xl p-3.5 shadow-2xl"
            >
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  Notifications
                </span>
                <button
                  type="button"
                  onClick={() => setNotifOpen(false)}
                  className="text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  Close
                </button>
              </div>
              <ul className="space-y-2">
                {activities.slice(0, 4).map((act) => (
                  <li
                    key={act.id}
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5 text-xs"
                  >
                    <p className="text-[var(--text-primary)]">
                      <span className="font-semibold">{act.actor}</span>{' '}
                      <span className="text-[var(--text-secondary)]">
                        {act.action}
                      </span>{' '}
                      <span className="font-medium">{act.target}</span>
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                      {act.timestamp} · {act.project}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={handleExport}
          leftIcon={<DownloadSimple className="h-3.5 w-3.5" aria-hidden="true" />}
          className="hidden xl:inline-flex"
        >
          Export
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={handleShare}
          leftIcon={<ShareNetwork className="h-3.5 w-3.5" aria-hidden="true" />}
          className="hidden xl:inline-flex"
        >
          Share
        </Button>

        <Button
          variant="contrast"
          size="sm"
          onClick={onOpenInviteModal}
          leftIcon={<UserPlus weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />}
          className="hidden sm:inline-flex"
        >
          Invite
        </Button>

        <button
          type="button"
          onClick={onToggleInspector}
          aria-pressed={inspectorVisible}
          aria-label="Toggle right inspector panel"
          title="Toggle inspector panel"
          className={cn(
            'hidden h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] xl:inline-flex',
            inspectorVisible &&
              'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]',
          )}
        >
          <SidebarSimple className="h-4 w-4 rotate-180" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle,
  Clock,
  DotsThree,
  FileText,
  Info,
  ListChecks,
  PencilLine,
  Pulse,
  Tray,
  Users,
  UsersThree,
} from '@phosphor-icons/react';
import {
  CYCLE_CAPACITY_SAMPLE,
  TEAM_PERFORMANCE_SAMPLE,
} from '../data/sampleWorkspaceData';
import { useNavigation } from '../context/NavigationContext';
import { useToast } from '../context/ToastContext';
import { useWorkspaceData } from '../context/WorkspaceDataContext';
import { useAsyncState, type ViewLoadState } from '../hooks/useAsyncState';
import type { ActivityCategory, WorkItemStatus } from '../types/workspace';
import { cn } from '../utils/cn';
import { HatchedBarChart } from '../components/charts/HatchedBarChart';
import { SegmentedCapacityBar } from '../components/charts/SegmentedCapacityBar';
import { Avatar, AvatarStack } from '../components/ui/Avatar';
import { Badge, type BadgeTone } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { ProgressRing } from '../components/ui/ProgressRing';
import { SegmentedTabs } from '../components/ui/SegmentedTabs';
import { EmptyState, ErrorState, LoadingState } from '../components/ui/States';

type WorkspaceTab = 'summary' | 'assigned' | 'created' | 'subscribed' | 'activity';
type ActivityFilter = 'all' | 'mentions' | 'comments';

const TABS: { id: WorkspaceTab; label: string; icon: typeof Pulse }[] = [
  { id: 'summary', label: 'Summary', icon: ListChecks },
  { id: 'assigned', label: 'Assigned', icon: Briefcase },
  { id: 'created', label: 'Created', icon: PencilLine },
  { id: 'subscribed', label: 'Subscribed', icon: Users },
  { id: 'activity', label: 'Activity', icon: Pulse },
];

const WORKLOAD_LANES: {
  status: WorkItemStatus;
  label: string;
  dueText: string;
  ringClass: string;
  pct: number;
}[] = [
  { status: 'backlog', label: 'Backlog', dueText: 'Due Nov 12', ringClass: 'text-zinc-400', pct: 35 },
  { status: 'not_started', label: 'Not started', dueText: 'Due Nov 14', ringClass: 'text-zinc-500', pct: 22 },
  { status: 'working', label: 'Working on', dueText: 'Due Nov 12', ringClass: 'text-blue-500', pct: 68 },
  { status: 'completed', label: 'Completed', dueText: 'Due Nov 12', ringClass: 'text-emerald-500', pct: 100 },
];

const ACTIVITY_BADGE: Record<
  ActivityCategory,
  { label: string; tone: BadgeTone }
> = {
  assigned: { label: 'Assigned', tone: 'info' },
  comment: { label: 'Comment', tone: 'neutral' },
  done: { label: 'Done', tone: 'success' },
  at_risk: { label: 'At risk', tone: 'danger' },
};

/** Primary Workspace Dashboard (v1) crafted to Tessera visual proportions. */
export function DashboardWorkspacePage() {
  const { workItems, activities, updateWorkItemStatus, openWorkItem } =
    useWorkspaceData();
  const { navigate, activeLabelFilter, setActiveLabelFilter } = useNavigation();
  const { pushToast } = useToast();
  const { viewState, setViewState, errorMessage, triggerReload } =
    useAsyncState('ready');

  const [activeTab, setActiveTab] = useState<WorkspaceTab>('summary');
  const [activityFilter, setActivityFilter] = useState<ActivityFilter>('all');
  const [rangeLabel, setRangeLabel] = useState<'Last 7 days' | 'Last 30 days'>(
    'Last 7 days',
  );
  const [selectedProject, setSelectedProject] = useState<string>('All');

  const filteredItems = useMemo(() => {
    let list = workItems;
    if (selectedProject !== 'All') {
      list = list.filter((w) => w.project === selectedProject);
    }
    if (activeLabelFilter === 'important') {
      list = list.filter((w) => w.priority === 'urgent' || w.priority === 'high');
    } else if (activeLabelFilter === 'warning') {
      list = list.filter((w) => w.status === 'not_started' || w.status === 'backlog');
    } else if (activeLabelFilter === 'info') {
      list = list.filter((w) => w.status === 'working');
    }

    if (activeTab === 'assigned') return list.filter((w) => w.assignedToMe);
    if (activeTab === 'created') return list.filter((w) => w.createdByMe);
    if (activeTab === 'subscribed') return list.filter((w) => w.subscribed);
    return list;
  }, [workItems, selectedProject, activeLabelFilter, activeTab]);

  const createdCount = workItems.filter((w) => w.createdByMe).length;
  const assignedCount = workItems.filter((w) => w.assignedToMe).length;
  const subscribedCount = workItems.filter((w) => w.subscribed).length;
  const openItemsCount = workItems.filter((w) => w.status !== 'completed').length;

  const filteredActivities = useMemo(() => {
    return activities.filter((entry) => {
      if (activityFilter === 'mentions') return Boolean(entry.isMention);
      if (activityFilter === 'comments') return Boolean(entry.isComment);
      return true;
    });
  }, [activities, activityFilter]);

  function handleViewStateChange(next: ViewLoadState) {
    if (next === 'loading') {
      triggerReload('ready');
    } else {
      setViewState(next);
    }
  }

  return (
    <div className="space-y-6">
      {/* Workspace Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <Users
            weight="duotone"
            className="h-5 w-5 text-[var(--text-secondary)]"
            aria-hidden="true"
          />
          <h1 className="text-[17px] font-semibold tracking-tight text-[var(--text-primary)]">
            Your work
          </h1>
          <Badge tone="neutral">Sample dataset</Badge>
          {activeLabelFilter !== 'all' && (
            <button
              type="button"
              onClick={() => setActiveLabelFilter('all')}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 text-xs text-[var(--text-primary)] hover:border-[var(--border-strong)]"
            >
              Label: {activeLabelFilter} ×
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="hidden items-center gap-1.5 text-xs text-[var(--text-muted)] sm:flex">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Updated just now</span>
          </div>

          <AvatarStack
            items={[
              { initials: 'RP', name: 'Raka Pratama' },
              { initials: 'NP', name: 'Nadia Putri' },
              { initials: 'BS', name: 'Bima Santoso' },
            ]}
          />

          <SegmentedTabs
            ariaLabel="Inspect UI states"
            value={viewState}
            onChange={handleViewStateChange}
            options={[
              { id: 'ready', label: 'Ready' },
              { id: 'loading', label: 'Loading' },
              { id: 'empty', label: 'Empty' },
              { id: 'error', label: 'Error' },
            ]}
          />
        </div>
      </div>

      {/* Underline Tab Bar */}
      <div
        role="tablist"
        aria-label="Workspace views"
        className="flex items-center gap-2 overflow-x-auto border-b border-[var(--border-hairline)]"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'relative inline-flex shrink-0 items-center gap-2 px-2.5 py-2.5 text-[13px] font-medium transition-colors',
                active
                  ? 'text-[var(--text-primary)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]',
              )}
            >
              <Icon
                weight={active ? 'duotone' : 'regular'}
                className="h-4 w-4"
                aria-hidden="true"
              />
              <span>{tab.label}</span>
              {active && (
                <motion.span
                  layoutId="workspace-tab-underline"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[var(--text-primary)]"
                />
              )}
            </button>
          );
        })}
      </div>

      {viewState === 'loading' && (
        <LoadingState label="Synchronizing sprint metrics and activity..." />
      )}

      {viewState === 'error' && (
        <ErrorState
          description={errorMessage}
          onRetry={() => triggerReload('ready')}
        />
      )}

      {viewState === 'empty' && (
        <EmptyState
          title="No work items match this view"
          description="Create a new work item or restore the sample workspace state to inspect metrics."
          actionLabel="Restore sample state"
          onAction={() => setViewState('ready')}
        />
      )}

      {viewState === 'ready' && (
        <>
          {activeTab === 'summary' && (
            <div className="space-y-6">
              {/* Overview 3 Metric Tiles */}
              <section aria-labelledby="overview-heading" className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2
                    id="overview-heading"
                    className="text-[14px] font-semibold text-[var(--text-primary)]"
                  >
                    Overview
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      setRangeLabel((prev) =>
                        prev === 'Last 7 days' ? 'Last 30 days' : 'Last 7 days',
                      )
                    }
                    className="surface-machined inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  >
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{rangeLabel}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('created')}
                    className="surface-machined bg-micro-grid group rounded-2xl p-4 text-left transition-all hover:border-[var(--border-strong)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
                        Work items created
                        <Info className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                      </span>
                      <FileText
                        weight="fill"
                        className="h-5 w-5 text-blue-500 transition-transform group-hover:scale-110"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="tabular-nums mt-3 text-[32px] leading-none font-semibold tracking-tight text-[var(--text-primary)]">
                      {createdCount}
                    </p>
                    <p className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-emerald-500">
                      <ArrowUpRight weight="bold" className="h-3 w-3" aria-hidden="true" />
                      <span>+3 in {rangeLabel.toLowerCase()}</span>
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('assigned')}
                    className="surface-machined bg-micro-grid group rounded-2xl p-4 text-left transition-all hover:border-[var(--border-strong)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
                        Work items assigned
                        <Info className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                      </span>
                      <Briefcase
                        weight="fill"
                        className="h-5 w-5 text-rose-500 transition-transform group-hover:scale-110"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="tabular-nums mt-3 text-[32px] leading-none font-semibold tracking-tight text-[var(--text-primary)]">
                      {assignedCount}
                    </p>
                    <p className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-emerald-500">
                      <ArrowUpRight weight="bold" className="h-3 w-3" aria-hidden="true" />
                      <span>2 due today</span>
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('subscribed')}
                    className="surface-machined bg-micro-grid group rounded-2xl p-4 text-left transition-all hover:border-[var(--border-strong)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
                        Work items subscribed
                        <Info className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                      </span>
                      <UsersThree
                        weight="fill"
                        className="h-5 w-5 text-indigo-400 transition-transform group-hover:scale-110"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="tabular-nums mt-3 text-[32px] leading-none font-semibold tracking-tight text-[var(--text-primary)]">
                      {subscribedCount}
                    </p>
                    <p className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-emerald-500">
                      <ArrowUpRight weight="bold" className="h-3 w-3" aria-hidden="true" />
                      <span>Across 4 modules</span>
                    </p>
                  </button>
                </div>
              </section>

              {/* Workload Status Strip */}
              <section aria-labelledby="workload-heading" className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2
                    id="workload-heading"
                    className="text-[14px] font-semibold text-[var(--text-primary)]"
                  >
                    Workload
                  </h2>
                  <button
                    type="button"
                    onClick={() => navigate('kanban')}
                    className="tabular-nums inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    <Tray className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{openItemsCount} open items</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {WORKLOAD_LANES.map((lane) => {
                    const laneItems = workItems.filter(
                      (w) => w.status === lane.status,
                    );
                    const assignees = Array.from(
                      new Set(laneItems.map((i) => i.assigneeInitials)),
                    ).slice(0, 2);

                    return (
                      <button
                        key={lane.status}
                        type="button"
                        onClick={() => navigate('kanban')}
                        className="surface-machined flex items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition-colors hover:border-[var(--border-strong)]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <ProgressRing
                            count={laneItems.length}
                            value={lane.pct}
                            strokeClass={lane.ringClass}
                          />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                              {lane.label}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                              {lane.dueText}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 -space-x-1">
                          {assignees.map((initials) => (
                            <Avatar
                              key={initials}
                              initials={initials}
                              size="xs"
                            />
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Capacity & Performance */}
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <Card
                  title="Cycle capacity"
                  subtitle={`${CYCLE_CAPACITY_SAMPLE.cycleName} · ${CYCLE_CAPACITY_SAMPLE.daysLeft} days left`}
                  surface="elevated"
                  headerAction={
                    <span className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      This cycle
                    </span>
                  }
                >
                  <SegmentedCapacityBar capacity={CYCLE_CAPACITY_SAMPLE} />
                </Card>

                <Card
                  title="Team performance"
                  subtitle="Items completed vs. assigned"
                  surface="elevated"
                  headerAction={
                    <select
                      aria-label="Select project filter"
                      value={selectedProject}
                      onChange={(e) => setSelectedProject(e.target.value)}
                      className="h-7 rounded-lg border border-[var(--border-hairline)] bg-[var(--cta-bg)] px-2.5 text-[11px] font-semibold text-[var(--cta-fg)]"
                    >
                      <option value="All">Lumina Core</option>
                      <option value="Enterprise RBAC">Enterprise RBAC</option>
                      <option value="Navigation Shell">Navigation Shell</option>
                    </select>
                  }
                >
                  <HatchedBarChart items={TEAM_PERFORMANCE_SAMPLE} />
                </Card>
              </div>
            </div>
          )}

          {/* Tabbed Work Item List (Assigned / Created / Subscribed) */}
          {(activeTab === 'assigned' ||
            activeTab === 'created' ||
            activeTab === 'subscribed') && (
            <Card
              title={`${activeTab[0].toUpperCase()}${activeTab.slice(1)} work items`}
              subtitle="Click any row to open the slide-over inspector or toggle completion"
              surface="elevated"
            >
              {filteredItems.length === 0 ? (
                <EmptyState
                  title="No items in this filter"
                  description="Clear active label filters or add a new work item."
                  actionLabel="Clear filters"
                  onAction={() => {
                    setActiveLabelFilter('all');
                    setSelectedProject('All');
                  }}
                />
              ) : (
                <ul className="divide-y divide-[var(--border-hairline)]">
                  {filteredItems.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            const next =
                              item.status === 'completed'
                                ? 'working'
                                : 'completed';
                            updateWorkItemStatus(item.id, next);
                            pushToast({
                              tone: 'success',
                              title: `${item.code} updated`,
                              description: `Marked as ${next.replace('_', ' ')}.`,
                            });
                          }}
                          aria-label={`Toggle completion for ${item.code}`}
                          className={cn(
                            'flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors',
                            item.status === 'completed'
                              ? 'border-emerald-500 bg-emerald-500/15 text-emerald-500'
                              : 'border-[var(--border-strong)] text-transparent hover:border-[var(--text-secondary)]',
                          )}
                        >
                          <CheckCircle weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openWorkItem(item.id)}
                          className="min-w-0 text-left hover:underline"
                        >
                          <p className="truncate text-[13.5px] font-medium text-[var(--text-primary)]">
                            <span className="font-mono-code mr-2 text-xs text-[var(--text-muted)]">
                              {item.code}
                            </span>
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                            {item.project} · Due {item.dueDate}
                          </p>
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge
                          tone={
                            item.status === 'completed'
                              ? 'success'
                              : item.status === 'working'
                                ? 'info'
                                : 'neutral'
                          }
                        >
                          {item.status.replace('_', ' ')}
                        </Badge>
                        <Avatar
                          initials={item.assigneeInitials}
                          name={item.assignee}
                          size="sm"
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          )}

          {/* Recent Activity Section */}
          {(activeTab === 'summary' || activeTab === 'activity') && (
            <section aria-labelledby="activity-heading" className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2
                  id="activity-heading"
                  className="text-[14px] font-semibold text-[var(--text-primary)]"
                >
                  Recent activity
                </h2>

                <div className="flex items-center gap-2">
                  <SegmentedTabs
                    ariaLabel="Filter recent activity"
                    value={activityFilter}
                    onChange={setActivityFilter}
                    options={[
                      { id: 'all', label: 'All' },
                      { id: 'mentions', label: 'Mentions' },
                      { id: 'comments', label: 'Comments' },
                    ]}
                  />
                  <button
                    type="button"
                    onClick={() => navigate('tables')}
                    className="px-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    View all
                  </button>
                </div>
              </div>

              {filteredActivities.length === 0 ? (
                <EmptyState
                  title="No matching activity"
                  description="No activity records match this filter."
                  actionLabel="Show all activity"
                  onAction={() => setActivityFilter('all')}
                />
              ) : (
                <div className="surface-machined divide-y divide-[var(--border-hairline)] rounded-2xl">
                  {filteredActivities.map((entry) => {
                    const badge = ACTIVITY_BADGE[entry.category];
                    return (
                      <div
                        key={entry.id}
                        className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-[var(--bg-subtle)]/35"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <Avatar
                            initials={entry.actorInitials}
                            name={entry.actor}
                            size="md"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-[13px] text-[var(--text-primary)]">
                              <span className="font-semibold">
                                {entry.actor}
                              </span>{' '}
                              <span className="text-[var(--text-secondary)]">
                                {entry.action}
                              </span>{' '}
                              <span className="font-medium">
                                {entry.target}
                              </span>
                            </p>
                            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                              {entry.timestamp} · {entry.project}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Badge tone={badge.tone} withDot>
                            {badge.label}
                          </Badge>
                          <button
                            type="button"
                            onClick={() => {
                              if (workItems[0]) openWorkItem(workItems[0].id);
                            }}
                            aria-label="Inspect related work item"
                            className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                          >
                            <DotsThree weight="bold" className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}
        </>
      )}
    </div>
  );
}

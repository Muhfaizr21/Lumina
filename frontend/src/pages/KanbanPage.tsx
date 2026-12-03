import { useMemo, useState } from 'react';
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { DotsSixVertical, Plus } from '@phosphor-icons/react';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { SegmentedTabs } from '../components/ui/SegmentedTabs';
import { useToast } from '../context/ToastContext';
import { useWorkspaceData } from '../context/WorkspaceDataContext';
import type { WorkItem, WorkItemStatus } from '../types/workspace';
import { cn } from '../utils/cn';

const COLUMNS: { status: WorkItemStatus; title: string; dot: string }[] = [
  { status: 'backlog', title: 'Backlog', dot: 'bg-zinc-400' },
  { status: 'not_started', title: 'Not started', dot: 'bg-amber-500' },
  { status: 'working', title: 'Working on', dot: 'bg-blue-500' },
  { status: 'completed', title: 'Completed', dot: 'bg-emerald-500' },
];

function KanbanCardView({
  card,
  isOverlay = false,
  onInspect,
}: {
  card: WorkItem;
  isOverlay?: boolean;
  onInspect?: () => void;
}) {
  return (
    <div
      className={cn(
        'surface-machined rounded-xl p-3.5 transition-colors',
        isOverlay
          ? 'rotate-1 scale-[1.02] border-[var(--border-strong)] shadow-2xl'
          : 'hover:border-[var(--border-strong)]',
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono-code text-[11px] font-medium text-[var(--text-muted)]">
          {card.code}
        </span>
        <Badge
          tone={
            card.priority === 'urgent'
              ? 'danger'
              : card.priority === 'high'
                ? 'warning'
                : 'neutral'
          }
        >
          {card.priority}
        </Badge>
      </div>

      <button
        type="button"
        onClick={onInspect}
        className="mt-2 block w-full text-left text-[13px] leading-snug font-medium text-[var(--text-primary)] hover:underline"
      >
        {card.title}
      </button>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-2.5 text-[11px] text-[var(--text-muted)]">
        <span className="truncate">{card.project}</span>
        <div className="flex shrink-0 items-center gap-1.5">
          <span>{card.dueDate}</span>
          <Avatar
            initials={card.assigneeInitials}
            name={card.assignee}
            size="xs"
          />
        </div>
      </div>
    </div>
  );
}

function SortableKanbanCard({
  card,
  onInspect,
}: {
  card: WorkItem;
  onInspect: () => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
    data: { status: card.status },
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn('group relative', isDragging && 'opacity-35')}
    >
      <button
        type="button"
        aria-label={`Drag ${card.code}`}
        {...attributes}
        {...listeners}
        className="absolute top-3 right-16 z-10 flex h-6 w-6 cursor-grab items-center justify-center rounded-md text-[var(--text-muted)] opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100 active:cursor-grabbing"
      >
        <DotsSixVertical weight="bold" className="h-4 w-4" aria-hidden="true" />
      </button>
      <KanbanCardView card={card} onInspect={onInspect} />
    </div>
  );
}

function KanbanLane({
  status,
  title,
  dot,
  cards,
  onInspectCard,
  onQuickAdd,
}: {
  status: WorkItemStatus;
  title: string;
  dot: string;
  cards: readonly WorkItem[];
  onInspectCard: (id: string) => void;
  onQuickAdd: (status: WorkItemStatus) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <section
      ref={setNodeRef}
      aria-label={`${title} column`}
      className={cn(
        'flex min-h-[420px] flex-col rounded-2xl border p-3 transition-colors',
        isOver
          ? 'border-[var(--accent-primary)]/50 bg-[var(--accent-soft)]'
          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/70',
      )}
    >
      <header className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${dot}`} aria-hidden="true" />
          <h2 className="text-[13px] font-semibold text-[var(--text-primary)]">
            {title}
          </h2>
          <span className="tabular-nums rounded-md bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
            {cards.length}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onQuickAdd(status)}
          aria-label={`Quick add to ${title}`}
          className="flex h-6 w-6 items-center justify-center rounded-md text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </header>

      <SortableContext
        items={cards.map((c) => c.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex flex-1 flex-col gap-2.5">
          {cards.length === 0 ? (
            <div className="bg-hatched flex flex-1 items-center justify-center rounded-xl border border-dashed border-[var(--border-hairline)] p-4 text-center text-xs text-[var(--text-muted)]">
              Drop card here
            </div>
          ) : (
            cards.map((card) => (
              <SortableKanbanCard
                key={card.id}
                card={card}
                onInspect={() => onInspectCard(card.id)}
              />
            ))
          )}
        </div>
      </SortableContext>
    </section>
  );
}

/** Physics-based Drag-and-Drop Kanban board powered by @dnd-kit. */
export function KanbanPage() {
  const { workItems, updateWorkItemStatus, addWorkItem, openWorkItem } =
    useWorkspaceData();
  const { pushToast } = useToast();
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'high'>('all');
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const visibleItems = useMemo(
    () =>
      priorityFilter === 'all'
        ? workItems
        : workItems.filter(
            (w) => w.priority === 'urgent' || w.priority === 'high',
          ),
    [workItems, priorityFilter],
  );

  const activeCard = useMemo(
    () => workItems.find((w) => w.id === activeId) ?? null,
    [workItems, activeId],
  );

  function handleDragStart(event: DragStartEvent) {
    setActiveId(String(event.active.id));
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveId(null);
    const { active, over } = event;
    if (!over) return;

    const dragged = workItems.find((w) => w.id === String(active.id));
    if (!dragged) return;

    const overId = String(over.id);
    const laneMatch = COLUMNS.find((c) => c.status === overId);
    const overCard = workItems.find((w) => w.id === overId);
    const targetStatus = laneMatch?.status ?? overCard?.status;

    if (targetStatus && targetStatus !== dragged.status) {
      updateWorkItemStatus(dragged.id, targetStatus);
      pushToast({
        tone: 'success',
        title: `${dragged.code} moved`,
        description: `Moved to ${targetStatus.replace('_', ' ')}.`,
      });
    }
  }

  function handleQuickAdd(status: WorkItemStatus) {
    addWorkItem({
      title: `New sprint task (${status.replace('_', ' ')})`,
      project: 'Lumina Core',
      priority: 'medium',
      status,
      assignee: 'Raka Pratama',
    });
    pushToast({ tone: 'success', title: 'Card added to lane' });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
            Kanban Board
          </h1>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Drag cards across columns or click any title to inspect in the slide-over drawer.
          </p>
        </div>

        <SegmentedTabs
          ariaLabel="Filter Kanban priority"
          value={priorityFilter}
          onChange={setPriorityFilter}
          options={[
            { id: 'all', label: 'All cards', count: workItems.length },
            {
              id: 'high',
              label: 'High & Urgent',
              count: workItems.filter(
                (w) => w.priority === 'urgent' || w.priority === 'high',
              ).length,
            },
          ]}
        />
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {COLUMNS.map((col) => (
            <KanbanLane
              key={col.status}
              status={col.status}
              title={col.title}
              dot={col.dot}
              cards={visibleItems.filter((w) => w.status === col.status)}
              onInspectCard={openWorkItem}
              onQuickAdd={handleQuickAdd}
            />
          ))}
        </div>

        <DragOverlay>
          {activeCard ? <KanbanCardView card={activeCard} isOverlay /> : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}

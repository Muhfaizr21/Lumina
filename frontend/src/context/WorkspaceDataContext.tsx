import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  INITIAL_ACTIVITIES,
  INITIAL_WORK_ITEMS,
} from '../data/sampleWorkspaceData';
import type {
  ActivityEntry,
  WorkItem,
  WorkItemPriority,
  WorkItemStatus,
} from '../types/workspace';

interface CreateWorkItemInput {
  title: string;
  project: string;
  priority: WorkItemPriority;
  status: WorkItemStatus;
  assignee: string;
}

interface WorkspaceDataContextValue {
  workItems: WorkItem[];
  activities: ActivityEntry[];
  selectedWorkItem: WorkItem | null;
  openWorkItem: (id: string) => void;
  closeWorkItem: () => void;
  addWorkItem: (input: CreateWorkItemInput) => void;
  updateWorkItem: (id: string, patch: Partial<WorkItem>) => void;
  updateWorkItemStatus: (id: string, status: WorkItemStatus) => void;
  bulkUpdateStatus: (ids: readonly string[], status: WorkItemStatus) => void;
  bulkDelete: (ids: readonly string[]) => void;
  deleteWorkItem: (id: string) => void;
  addCommentActivity: (item: WorkItem, commentText: string) => void;
  resetSampleData: () => void;
}

const WorkspaceDataContext = createContext<WorkspaceDataContextValue | null>(
  null,
);

function toInitials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || 'TM'
  );
}

export function WorkspaceDataProvider({ children }: { children: ReactNode }) {
  const [workItems, setWorkItems] = useState<WorkItem[]>(INITIAL_WORK_ITEMS);
  const [activities, setActivities] =
    useState<ActivityEntry[]>(INITIAL_ACTIVITIES);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedWorkItem = useMemo(
    () => workItems.find((w) => w.id === selectedId) ?? null,
    [workItems, selectedId],
  );

  const openWorkItem = useCallback((id: string) => {
    setSelectedId(id);
  }, []);

  const closeWorkItem = useCallback(() => {
    setSelectedId(null);
  }, []);

  const addWorkItem = useCallback((input: CreateWorkItemInput) => {
    const nextNumber = 61 + Math.floor(Math.random() * 30);
    const code = `LUM-${nextNumber}`;
    const newItem: WorkItem = {
      id: `wi-${Date.now()}`,
      code,
      title: input.title,
      project: input.project,
      priority: input.priority,
      status: input.status,
      assignee: input.assignee,
      assigneeInitials: toInitials(input.assignee),
      dueDate: 'Nov 18',
      createdByMe: true,
      assignedToMe: true,
      subscribed: true,
    };

    setWorkItems((prev) => [newItem, ...prev]);
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        actor: 'You',
        actorInitials: 'FA',
        action: 'created work item',
        target: `${code} ${input.title}`,
        timestamp: 'Just now',
        project: input.project,
        category: input.status === 'completed' ? 'done' : 'assigned',
      },
      ...prev,
    ]);
  }, []);

  const updateWorkItem = useCallback(
    (id: string, patch: Partial<WorkItem>) => {
      setWorkItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      );
    },
    [],
  );

  const updateWorkItemStatus = useCallback(
    (id: string, status: WorkItemStatus) => {
      setWorkItems((prev) =>
        prev.map((item) => {
          if (item.id !== id) return item;
          if (item.status !== status) {
            setActivities((actPrev) => [
              {
                id: `act-${Date.now()}`,
                actor: 'You',
                actorInitials: 'FA',
                action:
                  status === 'completed'
                    ? 'completed'
                    : `moved to ${status.replace('_', ' ')}`,
                target: `${item.code} ${item.title}`,
                timestamp: 'Just now',
                project: item.project,
                category: status === 'completed' ? 'done' : 'assigned',
              },
              ...actPrev,
            ]);
          }
          return { ...item, status };
        }),
      );
    },
    [],
  );

  const bulkUpdateStatus = useCallback(
    (ids: readonly string[], status: WorkItemStatus) => {
      const idSet = new Set(ids);
      setWorkItems((prev) =>
        prev.map((item) => (idSet.has(item.id) ? { ...item, status } : item)),
      );
    },
    [],
  );

  const bulkDelete = useCallback((ids: readonly string[]) => {
    const idSet = new Set(ids);
    setWorkItems((prev) => prev.filter((item) => !idSet.has(item.id)));
  }, []);

  const deleteWorkItem = useCallback((id: string) => {
    setWorkItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addCommentActivity = useCallback(
    (item: WorkItem, commentText: string) => {
      setActivities((prev) => [
        {
          id: `act-${Date.now()}`,
          actor: 'You',
          actorInitials: 'FA',
          action: `commented "${commentText.slice(0, 36)}${commentText.length > 36 ? '...' : ''}" on`,
          target: `${item.code} ${item.title}`,
          timestamp: 'Just now',
          project: item.project,
          category: 'comment',
          isComment: true,
        },
        ...prev,
      ]);
    },
    [],
  );

  const resetSampleData = useCallback(() => {
    setWorkItems(INITIAL_WORK_ITEMS);
    setActivities(INITIAL_ACTIVITIES);
  }, []);

  const value = useMemo(
    () => ({
      workItems,
      activities,
      selectedWorkItem,
      openWorkItem,
      closeWorkItem,
      addWorkItem,
      updateWorkItem,
      updateWorkItemStatus,
      bulkUpdateStatus,
      bulkDelete,
      deleteWorkItem,
      addCommentActivity,
      resetSampleData,
    }),
    [
      workItems,
      activities,
      selectedWorkItem,
      openWorkItem,
      closeWorkItem,
      addWorkItem,
      updateWorkItem,
      updateWorkItemStatus,
      bulkUpdateStatus,
      bulkDelete,
      deleteWorkItem,
      addCommentActivity,
      resetSampleData,
    ],
  );

  return (
    <WorkspaceDataContext.Provider value={value}>
      {children}
    </WorkspaceDataContext.Provider>
  );
}

export function useWorkspaceData(): WorkspaceDataContextValue {
  const ctx = useContext(WorkspaceDataContext);
  if (!ctx) {
    throw new Error(
      'useWorkspaceData must be used inside WorkspaceDataProvider',
    );
  }
  return ctx;
}

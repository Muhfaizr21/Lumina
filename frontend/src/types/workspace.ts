export type WorkItemStatus = 'backlog' | 'not_started' | 'working' | 'completed';

export type WorkItemPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface WorkItem {
  id: string;
  code: string;
  title: string;
  project: string;
  status: WorkItemStatus;
  priority: WorkItemPriority;
  assignee: string;
  assigneeInitials: string;
  dueDate: string;
  createdByMe?: boolean;
  assignedToMe?: boolean;
  subscribed?: boolean;
}

export type ActivityCategory = 'assigned' | 'comment' | 'done' | 'at_risk';

export interface ActivityEntry {
  id: string;
  actor: string;
  actorInitials: string;
  action: string;
  target: string;
  timestamp: string;
  project: string;
  category: ActivityCategory;
  isMention?: boolean;
  isComment?: boolean;
}

export interface TeamMemberMetric {
  id: string;
  name: string;
  initials: string;
  completionRate: number;
  barTone: 'emerald' | 'amber' | 'cobalt' | 'slate';
  deltaLabel?: string;
}

export interface UpcomingEvent {
  id: string;
  title: string;
  timeLabel: string;
  category: 'review' | 'demo' | 'standup';
}

export interface CycleCapacity {
  cycleName: string;
  daysLeft: number;
  totalHours: number;
  loggedPct: number;
  plannedPct: number;
  freePct: number;
}

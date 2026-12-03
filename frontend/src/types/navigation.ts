import type { Icon as PhosphorIcon } from '@phosphor-icons/react';

export type RouteId =
  | 'dashboard-v1'
  | 'dashboard-v2'
  | 'dashboard-v3'
  | 'widgets'
  | 'layout-options'
  | 'charts'
  | 'ui-elements'
  | 'forms'
  | 'tables'
  | 'calendar'
  | 'gallery'
  | 'kanban'
  | 'mailbox'
  | 'projects'
  | 'extras'
  | 'rbac'
  | 'settings'
  | 'docs'
  | 'multi-level-1'
  | 'multi-level-2'
  | 'multi-level-3';

export type NavBadgeTone = 'neutral' | 'info' | 'warning' | 'danger' | 'success';

export interface NavBadge {
  label: string;
  tone: NavBadgeTone;
}

export interface NavItemConfig {
  id: string;
  label: string;
  routeId?: RouteId;
  icon?: PhosphorIcon;
  iconWeight?: 'regular' | 'duotone' | 'fill';
  iconColorClass?: string;
  badge?: NavBadge;
  children?: NavItemConfig[];
}

export interface NavSectionConfig {
  id: string;
  title?: string;
  collapsible?: boolean;
  items: NavItemConfig[];
}

export interface BreadcrumbSegment {
  label: string;
  routeId?: RouteId;
}

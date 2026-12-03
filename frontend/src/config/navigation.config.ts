import {
  BookOpenText,
  CalendarBlank,
  ChartBar,
  ChartLineUp,
  CheckCircle,
  EnvelopeSimple,
  FolderOpen,
  Gauge,
  GearSix,
  GitBranch,
  Images,
  Kanban,
  Layout,
  Palette,
  ShieldCheck,
  Sliders,
  SquaresFour,
  Swatches,
  Table,
  UserCircleCheck,
} from '@phosphor-icons/react';
import type {
  BreadcrumbSegment,
  NavSectionConfig,
  RouteId,
} from '../types/navigation';

export interface RailItemConfig {
  id: string;
  label: string;
  routeId: RouteId;
  icon: typeof Gauge;
}

export const ICON_RAIL_TOP_ITEMS: RailItemConfig[] = [
  { id: 'rail-workspace', label: 'Workspace', routeId: 'dashboard-v1', icon: SquaresFour },
  { id: 'rail-analytics', label: 'Analytics', routeId: 'dashboard-v2', icon: ChartLineUp },
  { id: 'rail-kanban', label: 'Kanban Board', routeId: 'kanban', icon: Kanban },
  { id: 'rail-calendar', label: 'Calendar', routeId: 'calendar', icon: CalendarBlank },
  { id: 'rail-mailbox', label: 'Mailbox', routeId: 'mailbox', icon: EnvelopeSimple },
  { id: 'rail-tables', label: 'DataTables', routeId: 'tables', icon: Table },
  { id: 'rail-docs', label: 'Documentation', routeId: 'docs', icon: BookOpenText },
];

export const ICON_RAIL_BOTTOM_ITEMS: RailItemConfig[] = [
  { id: 'rail-rbac', label: 'Roles & Access', routeId: 'rbac', icon: ShieldCheck },
  { id: 'rail-settings', label: 'Settings', routeId: 'settings', icon: GearSix },
];

export const SIDEBAR_SECTIONS: NavSectionConfig[] = [
  {
    id: 'core',
    items: [
      {
        id: 'nav-dashboard',
        label: 'Dashboard',
        icon: Gauge,
        iconWeight: 'duotone',
        iconColorClass: 'text-orange-400',
        children: [
          { id: 'nav-dash-v1', label: 'Workspace v1', routeId: 'dashboard-v1' },
          { id: 'nav-dash-v2', label: 'Analytics v2', routeId: 'dashboard-v2' },
          { id: 'nav-dash-v3', label: 'Commerce v3', routeId: 'dashboard-v3' },
        ],
      },
      {
        id: 'nav-widgets',
        label: 'Widgets',
        routeId: 'widgets',
        icon: Swatches,
        iconWeight: 'duotone',
        iconColorClass: 'text-emerald-400',
        badge: { label: 'New', tone: 'info' },
      },
      {
        id: 'nav-layout',
        label: 'Layout Options',
        routeId: 'layout-options',
        icon: Layout,
        iconWeight: 'duotone',
        iconColorClass: 'text-sky-400',
        badge: { label: '4', tone: 'neutral' },
      },
    ],
  },
  {
    id: 'components',
    title: 'Components',
    collapsible: true,
    items: [
      {
        id: 'nav-charts',
        label: 'Charts',
        routeId: 'charts',
        icon: ChartBar,
        iconWeight: 'duotone',
        iconColorClass: 'text-blue-400',
      },
      {
        id: 'nav-ui',
        label: 'UI Elements',
        routeId: 'ui-elements',
        icon: Palette,
        iconWeight: 'duotone',
        iconColorClass: 'text-amber-400',
      },
      {
        id: 'nav-forms',
        label: 'Forms & Wizard',
        routeId: 'forms',
        icon: Sliders,
        iconWeight: 'duotone',
        iconColorClass: 'text-emerald-400',
      },
      {
        id: 'nav-tables',
        label: 'Tables & Grid',
        routeId: 'tables',
        icon: Table,
        iconWeight: 'duotone',
        iconColorClass: 'text-rose-400',
      },
    ],
  },
  {
    id: 'examples',
    title: 'Examples & Apps',
    collapsible: true,
    items: [
      {
        id: 'nav-kanban',
        label: 'Kanban Board',
        routeId: 'kanban',
        icon: Kanban,
        iconWeight: 'duotone',
        iconColorClass: 'text-sky-400',
      },
      {
        id: 'nav-calendar',
        label: 'Calendar',
        routeId: 'calendar',
        icon: CalendarBlank,
        iconWeight: 'duotone',
        iconColorClass: 'text-amber-400',
        badge: { label: '3', tone: 'neutral' },
      },
      {
        id: 'nav-mailbox',
        label: 'Mailbox',
        routeId: 'mailbox',
        icon: EnvelopeSimple,
        iconWeight: 'duotone',
        iconColorClass: 'text-blue-400',
        badge: { label: '2', tone: 'info' },
      },
      {
        id: 'nav-projects',
        label: 'Projects & Pages',
        routeId: 'projects',
        icon: FolderOpen,
        iconWeight: 'duotone',
        iconColorClass: 'text-orange-400',
      },
      {
        id: 'nav-gallery',
        label: 'Gallery',
        routeId: 'gallery',
        icon: Images,
        iconWeight: 'duotone',
        iconColorClass: 'text-emerald-400',
      },
      {
        id: 'nav-extras',
        label: 'Auth & Error Views',
        routeId: 'extras',
        icon: UserCircleCheck,
        iconWeight: 'duotone',
        iconColorClass: 'text-rose-400',
      },
    ],
  },
  {
    id: 'system',
    title: 'Enterprise & System',
    collapsible: true,
    items: [
      {
        id: 'nav-rbac',
        label: 'Users & RBAC',
        routeId: 'rbac',
        icon: ShieldCheck,
        iconWeight: 'duotone',
        iconColorClass: 'text-emerald-400',
      },
      {
        id: 'nav-settings',
        label: 'Settings',
        routeId: 'settings',
        icon: GearSix,
      },
      {
        id: 'nav-docs',
        label: 'Documentation',
        routeId: 'docs',
        icon: BookOpenText,
      },
      {
        id: 'nav-multilevel',
        label: 'Multi Level Menu',
        icon: GitBranch,
        children: [
          {
            id: 'nav-lvl-1',
            label: 'Level 1 Overview',
            routeId: 'multi-level-1',
          },
          {
            id: 'nav-lvl-1b',
            label: 'Level 1 Group',
            children: [
              {
                id: 'nav-lvl-2a',
                label: 'Level 2 Item',
                routeId: 'multi-level-2',
              },
              {
                id: 'nav-lvl-2b',
                label: 'Level 2 Nested',
                children: [
                  {
                    id: 'nav-lvl-3a',
                    label: 'Level 3 Leaf',
                    routeId: 'multi-level-3',
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

export const ROUTE_TITLES: Record<RouteId, { title: string; group: string }> = {
  'dashboard-v1': { title: 'Dashboard', group: 'Workspace' },
  'dashboard-v2': { title: 'Analytics v2', group: 'Dashboard' },
  'dashboard-v3': { title: 'Commerce v3', group: 'Dashboard' },
  widgets: { title: 'Widgets', group: 'Components' },
  'layout-options': { title: 'Layout Options', group: 'Workspace' },
  charts: { title: 'Charts', group: 'Components' },
  'ui-elements': { title: 'UI Elements', group: 'Components' },
  forms: { title: 'Forms & Validation', group: 'Components' },
  tables: { title: 'DataTables', group: 'Components' },
  calendar: { title: 'Calendar', group: 'Examples' },
  gallery: { title: 'Gallery', group: 'Examples' },
  kanban: { title: 'Kanban Board', group: 'Examples' },
  mailbox: { title: 'Mailbox', group: 'Examples' },
  projects: { title: 'Projects & Pages', group: 'Examples' },
  extras: { title: 'Auth & Error Views', group: 'Examples' },
  rbac: { title: 'Users & RBAC', group: 'Enterprise' },
  settings: { title: 'System Settings', group: 'Enterprise' },
  docs: { title: 'Documentation', group: 'Miscellaneous' },
  'multi-level-1': { title: 'Multi Level (L1)', group: 'Multi Level' },
  'multi-level-2': { title: 'Multi Level (L2)', group: 'Multi Level' },
  'multi-level-3': { title: 'Multi Level (L3)', group: 'Multi Level' },
};

export function getBreadcrumbs(routeId: RouteId): BreadcrumbSegment[] {
  const meta = ROUTE_TITLES[routeId];
  return [
    { label: 'Lumina', routeId: 'dashboard-v1' },
    { label: meta.group },
    { label: meta.title, routeId },
  ];
}

export const QUICK_COMMANDS: {
  id: string;
  label: string;
  group: string;
  routeId: RouteId;
  icon: typeof CheckCircle;
}[] = [
  { id: 'cmd-d1', label: 'Go to Workspace Dashboard (v1)', group: 'Dashboards', routeId: 'dashboard-v1', icon: SquaresFour },
  { id: 'cmd-d2', label: 'Go to Analytics Dashboard (v2)', group: 'Dashboards', routeId: 'dashboard-v2', icon: ChartLineUp },
  { id: 'cmd-d3', label: 'Go to Commerce Dashboard (v3)', group: 'Dashboards', routeId: 'dashboard-v3', icon: Gauge },
  { id: 'cmd-kb', label: 'Open Kanban Board', group: 'Apps', routeId: 'kanban', icon: Kanban },
  { id: 'cmd-cal', label: 'Open Team Calendar', group: 'Apps', routeId: 'calendar', icon: CalendarBlank },
  { id: 'cmd-mail', label: 'Open Mailbox', group: 'Apps', routeId: 'mailbox', icon: EnvelopeSimple },
  { id: 'cmd-tbl', label: 'Open TanStack DataTable', group: 'Components', routeId: 'tables', icon: Table },
  { id: 'cmd-frm', label: 'Open Forms & Wizard', group: 'Components', routeId: 'forms', icon: Sliders },
  { id: 'cmd-cht', label: 'Open Recharts Suite', group: 'Components', routeId: 'charts', icon: ChartBar },
  { id: 'cmd-ext', label: 'Open Auth & Error Templates', group: 'Examples', routeId: 'extras', icon: UserCircleCheck },
  { id: 'cmd-lay', label: 'Configure Layout Options', group: 'System', routeId: 'layout-options', icon: Layout },
  { id: 'cmd-rbac', label: 'Manage Users & Roles (RBAC)', group: 'System', routeId: 'rbac', icon: ShieldCheck },
  { id: 'cmd-set', label: 'Open System Settings', group: 'System', routeId: 'settings', icon: GearSix },
];

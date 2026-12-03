import { lazy, Suspense, useEffect, type ReactNode } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { LoadingState } from './components/ui/States';
import { LayoutProvider } from './context/LayoutContext';
import {
  NavigationProvider,
  useNavigation,
} from './context/NavigationContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { WorkspaceDataProvider } from './context/WorkspaceDataContext';
import { DashboardWorkspacePage } from './pages/DashboardWorkspacePage';
import type { RouteId } from './types/navigation';

const loadLanding = () => import('./landing/LandingPage');
const loadAppShell = () => import('./components/layout/AppShell');
const loadVariants = () => import('./pages/DashboardVariantsPage');
const loadWidgets = () => import('./pages/WidgetsPage');
const loadLayouts = () => import('./pages/LayoutOptionsPage');
const loadCharts = () => import('./pages/ChartsPage');
const loadUIElements = () => import('./pages/UIElementsPage');
const loadForms = () => import('./pages/FormsPage');
const loadTables = () => import('./pages/TablesPage');
const loadCalendar = () => import('./pages/CalendarPage');
const loadKanban = () => import('./pages/KanbanPage');
const loadMailbox = () => import('./pages/MailboxPage');
const loadProjectsGallery = () => import('./pages/ProjectsAndGalleryPage');
const loadExtras = () => import('./pages/ExtrasPage');
const loadRbacSettings = () => import('./pages/RbacAndSettingsPage');
const loadDocsMulti = () => import('./pages/DocsAndMultiLevelPage');

const LandingPage = lazy(() =>
  loadLanding().then((m) => ({ default: m.LandingPage })),
);
const AppShell = lazy(() =>
  loadAppShell().then((m) => ({ default: m.AppShell })),
);
const DashboardAnalyticsPage = lazy(() =>
  loadVariants().then((m) => ({ default: m.DashboardAnalyticsPage })),
);
const DashboardCommercePage = lazy(() =>
  loadVariants().then((m) => ({ default: m.DashboardCommercePage })),
);
const WidgetsPage = lazy(() =>
  loadWidgets().then((m) => ({ default: m.WidgetsPage })),
);
const LayoutOptionsPage = lazy(() =>
  loadLayouts().then((m) => ({ default: m.LayoutOptionsPage })),
);
const ChartsPage = lazy(() =>
  loadCharts().then((m) => ({ default: m.ChartsPage })),
);
const UIElementsPage = lazy(() =>
  loadUIElements().then((m) => ({ default: m.UIElementsPage })),
);
const FormsPage = lazy(() =>
  loadForms().then((m) => ({ default: m.FormsPage })),
);
const TablesPage = lazy(() =>
  loadTables().then((m) => ({ default: m.TablesPage })),
);
const CalendarPage = lazy(() =>
  loadCalendar().then((m) => ({ default: m.CalendarPage })),
);
const KanbanPage = lazy(() =>
  loadKanban().then((m) => ({ default: m.KanbanPage })),
);
const MailboxPage = lazy(() =>
  loadMailbox().then((m) => ({ default: m.MailboxPage })),
);
const ProjectsPage = lazy(() =>
  loadProjectsGallery().then((m) => ({ default: m.ProjectsPage })),
);
const GalleryPage = lazy(() =>
  loadProjectsGallery().then((m) => ({ default: m.GalleryPage })),
);
const ExtrasPage = lazy(() =>
  loadExtras().then((m) => ({ default: m.ExtrasPage })),
);
const RbacPage = lazy(() =>
  loadRbacSettings().then((m) => ({ default: m.RbacPage })),
);
const SettingsPage = lazy(() =>
  loadRbacSettings().then((m) => ({ default: m.SettingsPage })),
);
const DocsPage = lazy(() =>
  loadDocsMulti().then((m) => ({ default: m.DocsPage })),
);
const MultiLevelPage = lazy(() =>
  loadDocsMulti().then((m) => ({ default: m.MultiLevelPage })),
);

const ROUTE_VIEW_MAP: Record<RouteId, () => ReactNode> = {
  'dashboard-v1': () => <DashboardWorkspacePage />,
  'dashboard-v2': () => <DashboardAnalyticsPage />,
  'dashboard-v3': () => <DashboardCommercePage />,
  widgets: () => <WidgetsPage />,
  'layout-options': () => <LayoutOptionsPage />,
  charts: () => <ChartsPage />,
  'ui-elements': () => <UIElementsPage />,
  forms: () => <FormsPage />,
  tables: () => <TablesPage />,
  calendar: () => <CalendarPage />,
  gallery: () => <GalleryPage />,
  kanban: () => <KanbanPage />,
  mailbox: () => <MailboxPage />,
  projects: () => <ProjectsPage />,
  extras: () => <ExtrasPage />,
  rbac: () => <RbacPage />,
  settings: () => <SettingsPage />,
  docs: () => <DocsPage />,
  'multi-level-1': () => <MultiLevelPage level={1} />,
  'multi-level-2': () => <MultiLevelPage level={2} />,
  'multi-level-3': () => <MultiLevelPage level={3} />,
};

function ActiveRouteView() {
  const { activeRoute } = useNavigation();
  const renderPage =
    ROUTE_VIEW_MAP[activeRoute] ?? ROUTE_VIEW_MAP['dashboard-v1'];

  // Warm lazy route chunks during browser idle time so menu navigation is 0ms instant
  useEffect(() => {
    const prefetchAll = () => {
      void Promise.allSettled([
        loadDocsMulti(),
        loadRbacSettings(),
        loadExtras(),
        loadKanban(),
        loadTables(),
        loadVariants(),
        loadCharts(),
        loadWidgets(),
        loadLayouts(),
        loadUIElements(),
        loadForms(),
        loadCalendar(),
        loadMailbox(),
        loadProjectsGallery(),
      ]);
    };

    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(prefetchAll, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = globalThis.setTimeout(prefetchAll, 400);
    return () => globalThis.clearTimeout(timer);
  }, []);

  return (
    <Suspense fallback={<LoadingState label="Loading module..." />}>
      <motion.div
        key={activeRoute}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
      >
        {renderPage()}
      </motion.div>
    </Suspense>
  );
}

/** Switches cleanly between the isolated Landing Page and the Live Admin Workspace. */
function SurfaceRouter() {
  const { surfaceMode, openDemo } = useNavigation();

  // Warm the Admin AppShell chunk while user reads the Landing Page so clicking "Live Demo" is instantaneous
  useEffect(() => {
    if (surfaceMode !== 'landing') return;
    const timer = globalThis.setTimeout(() => {
      void loadAppShell();
    }, 500);
    return () => globalThis.clearTimeout(timer);
  }, [surfaceMode]);

  if (surfaceMode === 'landing') {
    return (
      <Suspense fallback={<div style={{ minHeight: '100dvh', background: '#08090a' }} />}>
        <LandingPage onOpenDemo={openDemo} />
      </Suspense>
    );
  }

  return (
    <Suspense fallback={<LoadingState label="Opening Live Workspace..." />}>
      <AppShell>
        <ActiveRouteView />
      </AppShell>
    </Suspense>
  );
}

/** Root Lumina application composing theme, layout, navigation, and workspace providers. */
function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LayoutProvider>
          <NavigationProvider>
            <ToastProvider>
              <WorkspaceDataProvider>
                <SurfaceRouter />
              </WorkspaceDataProvider>
            </ToastProvider>
          </NavigationProvider>
        </LayoutProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;

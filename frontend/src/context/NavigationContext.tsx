import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { ROUTE_TITLES } from '../config/navigation.config';
import type { RouteId } from '../types/navigation';

export type LabelFilter = 'all' | 'important' | 'warning' | 'info';
export type AppSurfaceMode = 'landing' | 'demo';

interface LuminaHistoryState {
  luminaSurface?: AppSurfaceMode;
  route?: string;
}

function isValidRouteId(candidate: unknown): candidate is RouteId {
  return (
    typeof candidate === 'string' &&
    Object.prototype.hasOwnProperty.call(ROUTE_TITLES, candidate)
  );
}

/** Builds a same-origin URL and collapses leading slashes so `//path` is never treated as a host. */
function getSafeSameOriginUrl(): string {
  const normalizedPath =
    window.location.pathname.replace(/^\/+/, '/') || '/';
  return `${window.location.origin}${normalizedPath}${window.location.search}`;
}

function syncHistoryState(
  method: 'replaceState' | 'pushState',
  state: LuminaHistoryState,
): void {
  try {
    window.history[method](state, '', getSafeSameOriginUrl());
  } catch {
    window.history[method](state, '');
  }
}

interface NavigationContextValue {
  surfaceMode: AppSurfaceMode;
  activeRoute: RouteId;
  navigate: (route: RouteId) => void;
  openDemo: (route?: RouteId) => void;
  openLanding: () => void;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  activeLabelFilter: LabelFilter;
  setActiveLabelFilter: (filter: LabelFilter) => void;
}

const NavigationContext = createContext<NavigationContextValue | null>(null);

export function NavigationProvider({ children }: { children: ReactNode }) {
  // Always boot into the Landing Page on initial page load / browser refresh
  const [surfaceMode, setSurfaceMode] = useState<AppSurfaceMode>('landing');
  const [activeRoute, setActiveRoute] = useState<RouteId>('dashboard-v1');
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [activeLabelFilter, setActiveLabelFilter] =
    useState<LabelFilter>('all');

  useEffect(() => {
    // Strip any legacy #/demo hash on initial load/refresh so URL stays clean on Landing
    syncHistoryState('replaceState', {
      luminaSurface: 'landing',
      route: 'dashboard-v1',
    });

    const handlePopState = (event: PopStateEvent) => {
      const state = (event.state ?? null) as LuminaHistoryState | null;
      if (state?.luminaSurface === 'demo') {
        setSurfaceMode('demo');
        setActiveRoute(
          isValidRouteId(state.route) ? state.route : 'dashboard-v1',
        );
      } else {
        setCommandPaletteOpen(false);
        setSurfaceMode('landing');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((route: RouteId) => {
    setSurfaceMode('demo');
    setActiveRoute(route);
    syncHistoryState('replaceState', { luminaSurface: 'demo', route });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openDemo = useCallback((route: RouteId = 'dashboard-v1') => {
    setSurfaceMode('demo');
    setActiveRoute(route);
    syncHistoryState('pushState', { luminaSurface: 'demo', route });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openLanding = useCallback(() => {
    setCommandPaletteOpen(false);
    setSurfaceMode('landing');
    syncHistoryState('pushState', {
      luminaSurface: 'landing',
      route: 'dashboard-v1',
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const value = useMemo(
    () => ({
      surfaceMode,
      activeRoute,
      navigate,
      openDemo,
      openLanding,
      commandPaletteOpen,
      setCommandPaletteOpen,
      activeLabelFilter,
      setActiveLabelFilter,
    }),
    [
      surfaceMode,
      activeRoute,
      navigate,
      openDemo,
      openLanding,
      commandPaletteOpen,
      activeLabelFilter,
    ],
  );

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation(): NavigationContextValue {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    throw new Error('useNavigation must be used inside NavigationProvider');
  }
  return ctx;
}

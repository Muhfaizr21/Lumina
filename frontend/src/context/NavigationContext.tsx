import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { RouteId } from '../types/navigation';

export type LabelFilter = 'all' | 'important' | 'warning' | 'info';

interface NavigationContextValue {
  activeRoute: RouteId;
  navigate: (route: RouteId) => void;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  activeLabelFilter: LabelFilter;
  setActiveLabelFilter: (filter: LabelFilter) => void;
}

const NavigationContext = createContext<NavigationContextValue | null>(null);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [activeRoute, setActiveRoute] = useState<RouteId>('dashboard-v1');
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [activeLabelFilter, setActiveLabelFilter] =
    useState<LabelFilter>('all');

  const navigate = useCallback((route: RouteId) => {
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const value = useMemo(
    () => ({
      activeRoute,
      navigate,
      commandPaletteOpen,
      setCommandPaletteOpen,
      activeLabelFilter,
      setActiveLabelFilter,
    }),
    [activeRoute, navigate, commandPaletteOpen, activeLabelFilter],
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

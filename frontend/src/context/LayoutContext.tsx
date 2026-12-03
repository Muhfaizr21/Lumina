import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { LayoutConfig, LayoutPreset } from '../types/layout';

const DEFAULT_LAYOUT: LayoutConfig = {
  preset: 'workspace',
  sidebarOpen: true,
  mobileSidebarOpen: false,
  inspectorOpen: true,
  fixedHeader: true,
  fixedFooter: false,
};

interface LayoutContextValue {
  config: LayoutConfig;
  setPreset: (preset: LayoutPreset) => void;
  toggleSidebar: () => void;
  setMobileSidebarOpen: (open: boolean) => void;
  toggleInspector: () => void;
  toggleFixedHeader: () => void;
  toggleFixedFooter: () => void;
  resetLayout: () => void;
}

const LayoutContext = createContext<LayoutContextValue | null>(null);

export function LayoutProvider({ children }: { children: ReactNode }) {
  const [persisted, setPersisted] = useLocalStorage<
    Omit<LayoutConfig, 'mobileSidebarOpen'>
  >('lumina.layout', {
    preset: DEFAULT_LAYOUT.preset,
    sidebarOpen: DEFAULT_LAYOUT.sidebarOpen,
    inspectorOpen: DEFAULT_LAYOUT.inspectorOpen,
    fixedHeader: DEFAULT_LAYOUT.fixedHeader,
    fixedFooter: DEFAULT_LAYOUT.fixedFooter,
  });

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const setPreset = useCallback(
    (preset: LayoutPreset) => {
      setPersisted((prev) => ({
        ...prev,
        preset,
        sidebarOpen: preset === 'top-nav' ? false : preset === 'compact-rail' ? false : true,
      }));
    },
    [setPersisted],
  );

  const toggleSidebar = useCallback(() => {
    setPersisted((prev) => ({ ...prev, sidebarOpen: !prev.sidebarOpen }));
  }, [setPersisted]);

  const toggleInspector = useCallback(() => {
    setPersisted((prev) => ({ ...prev, inspectorOpen: !prev.inspectorOpen }));
  }, [setPersisted]);

  const toggleFixedHeader = useCallback(() => {
    setPersisted((prev) => ({ ...prev, fixedHeader: !prev.fixedHeader }));
  }, [setPersisted]);

  const toggleFixedFooter = useCallback(() => {
    setPersisted((prev) => ({ ...prev, fixedFooter: !prev.fixedFooter }));
  }, [setPersisted]);

  const resetLayout = useCallback(() => {
    setPersisted({
      preset: DEFAULT_LAYOUT.preset,
      sidebarOpen: DEFAULT_LAYOUT.sidebarOpen,
      inspectorOpen: DEFAULT_LAYOUT.inspectorOpen,
      fixedHeader: DEFAULT_LAYOUT.fixedHeader,
      fixedFooter: DEFAULT_LAYOUT.fixedFooter,
    });
  }, [setPersisted]);

  const value = useMemo<LayoutContextValue>(
    () => ({
      config: { ...persisted, mobileSidebarOpen },
      setPreset,
      toggleSidebar,
      setMobileSidebarOpen,
      toggleInspector,
      toggleFixedHeader,
      toggleFixedFooter,
      resetLayout,
    }),
    [
      persisted,
      mobileSidebarOpen,
      setPreset,
      toggleSidebar,
      toggleInspector,
      toggleFixedHeader,
      toggleFixedFooter,
      resetLayout,
    ],
  );

  return (
    <LayoutContext.Provider value={value}>{children}</LayoutContext.Provider>
  );
}

export function useLayout(): LayoutContextValue {
  const ctx = useContext(LayoutContext);
  if (!ctx) throw new Error('useLayout must be used inside LayoutProvider');
  return ctx;
}

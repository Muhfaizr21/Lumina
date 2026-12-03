export type ThemeMode = 'dark' | 'light' | 'system';

export type ResolvedTheme = 'dark' | 'light';

export type LayoutPreset = 'workspace' | 'top-nav' | 'boxed' | 'compact-rail';

export interface LayoutConfig {
  preset: LayoutPreset;
  sidebarOpen: boolean;
  mobileSidebarOpen: boolean;
  inspectorOpen: boolean;
  fixedHeader: boolean;
  fixedFooter: boolean;
}

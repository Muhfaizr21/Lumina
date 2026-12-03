import { ArrowCounterClockwise } from '@phosphor-icons/react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { SegmentedTabs } from '../components/ui/SegmentedTabs';
import { useLayout } from '../context/LayoutContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import type { LayoutPreset, ThemeMode } from '../types/layout';
import { cn } from '../utils/cn';

const PRESETS: { id: LayoutPreset; title: string; desc: string }[] = [
  {
    id: 'workspace',
    title: 'Workspace 3-Pane',
    desc: 'Icon rail, collapsible treeview sidebar, and contextual inspector.',
  },
  {
    id: 'compact-rail',
    title: 'Collapsed Sidebar',
    desc: 'Icon rail only for maximum horizontal canvas width.',
  },
  {
    id: 'top-nav',
    title: 'Top Navigation',
    desc: 'Horizontal top bar links without left sidebar.',
  },
  {
    id: 'boxed',
    title: 'Boxed Container',
    desc: 'Centered 1440px max-width layout frame.',
  },
];

/** AdminLTE Layout Options & Theme Switcher configurator. */
export function LayoutOptionsPage() {
  const {
    config,
    setPreset,
    toggleInspector,
    toggleFixedHeader,
    toggleFixedFooter,
    resetLayout,
  } = useLayout();
  const { mode, setMode } = useTheme();
  const { pushToast } = useToast();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
            Layout Options
          </h1>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Live Lumina shell presets, pinned regions, and dual-surface theme controls.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          leftIcon={
            <ArrowCounterClockwise className="h-3.5 w-3.5" aria-hidden="true" />
          }
          onClick={() => {
            resetLayout();
            setMode('dark');
            pushToast({ tone: 'info', title: 'Layout reset to defaults' });
          }}
        >
          Reset defaults
        </Button>
      </div>

      <Card
        title="Shell Presets"
        subtitle="Applied immediately and saved to localStorage"
        surface="elevated"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {PRESETS.map((preset) => {
            const active = config.preset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setPreset(preset.id);
                  pushToast({
                    tone: 'success',
                    title: `Preset: ${preset.title}`,
                  });
                }}
                className={cn(
                  'rounded-xl border p-4 text-left transition-colors',
                  active
                    ? 'border-[var(--border-strong)] bg-[var(--bg-subtle)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]',
                )}
              >
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {preset.title}
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {preset.desc}
                </p>
              </button>
            );
          })}
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card
          title="Color Mode"
          subtitle="Verified WCAG AA contrast in True Carbon and Warm Alabaster"
          surface="elevated"
        >
          <SegmentedTabs
            ariaLabel="Theme mode"
            value={mode}
            onChange={(m: ThemeMode) => setMode(m)}
            size="md"
            options={[
              { id: 'dark', label: 'Dark (Carbon)' },
              { id: 'light', label: 'Light (Alabaster)' },
              { id: 'system', label: 'System Auto' },
            ]}
          />
        </Card>

        <Card
          title="Structural Toggles"
          subtitle="Control sticky chrome and Workspace v1 inspector"
          surface="elevated"
        >
          <div className="space-y-3 text-xs">
            {[
              {
                label: 'Workspace v1 Inspector (xl+)',
                checked: config.inspectorOpen,
                onChange: toggleInspector,
              },
              {
                label: 'Fixed Top Navbar',
                checked: config.fixedHeader,
                onChange: toggleFixedHeader,
              },
              {
                label: 'Fixed Footer',
                checked: config.fixedFooter,
                onChange: toggleFixedFooter,
              },
            ].map((item) => (
              <label
                key={item.label}
                className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5"
              >
                <span className="font-medium text-[var(--text-primary)]">
                  {item.label}
                </span>
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={item.onChange}
                  className="h-4 w-4 accent-blue-500"
                />
              </label>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

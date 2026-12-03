import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle, MagnifyingGlass, X } from '@phosphor-icons/react';
import { QUICK_COMMANDS } from '../../config/navigation.config';
import { useNavigation } from '../../context/NavigationContext';
import { useWorkspaceData } from '../../context/WorkspaceDataContext';
import { useKeyboardShortcut } from '../../hooks/useKeyboardShortcut';
import { cn } from '../../utils/cn';

/** Global Cmd+K / Ctrl+K Command Palette with Phosphor duotone icons. */
export function CommandPalette() {
  const { commandPaletteOpen, setCommandPaletteOpen, navigate } =
    useNavigation();
  const { workItems, openWorkItem } = useWorkspaceData();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const closePalette = useCallback(() => {
    setCommandPaletteOpen(false);
    setQuery('');
    setSelectedIndex(0);
  }, [setCommandPaletteOpen]);

  useKeyboardShortcut({
    key: 'k',
    metaOrCtrl: true,
    handler: (event) => {
      event.preventDefault();
      if (commandPaletteOpen) {
        closePalette();
      } else {
        setQuery('');
        setSelectedIndex(0);
        setCommandPaletteOpen(true);
      }
    },
  });

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedRoutes = QUICK_COMMANDS.filter(
      (cmd) =>
        !q ||
        cmd.label.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q),
    ).map((cmd) => ({
      id: cmd.id,
      label: cmd.label,
      meta: cmd.group,
      icon: cmd.icon,
      onSelect: () => navigate(cmd.routeId),
    }));

    const matchedTasks = workItems
      .filter(
        (item) =>
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.code.toLowerCase().includes(q),
      )
      .slice(0, 4)
      .map((item) => ({
        id: item.id,
        label: `${item.code}: ${item.title}`,
        meta: item.project,
        icon: CheckCircle,
        onSelect: () => openWorkItem(item.id),
      }));

    return [...matchedRoutes, ...matchedTasks].slice(0, 9);
  }, [query, workItems, navigate, openWorkItem]);

  useEffect(() => {
    if (!commandPaletteOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        closePalette();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          results.length > 0 ? (prev + 1) % results.length : 0,
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          results.length > 0 ? (prev - 1 + results.length) % results.length : 0,
        );
      } else if (e.key === 'Enter' && results[selectedIndex]) {
        e.preventDefault();
        results[selectedIndex].onSelect();
        closePalette();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commandPaletteOpen, results, selectedIndex, closePalette]);

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePalette}
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ type: 'spring', stiffness: 450, damping: 34 }}
            className="surface-machined relative z-10 w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-2.5 border-b border-[var(--border-hairline)] px-4 py-3.5">
              <MagnifyingGlass
                className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                aria-hidden="true"
              />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                aria-label="Search commands and pages"
                placeholder="Jump to a view, AdminLTE module, or work item..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={closePalette}
                aria-label="Close command palette"
                className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {results.length === 0 ? (
                <p className="px-3 py-8 text-center text-xs text-[var(--text-muted)]">
                  No matching views or work items for "{query}".
                </p>
              ) : (
                <ul className="space-y-0.5">
                  {results.map((item, idx) => {
                    const Icon = item.icon;
                    const active = idx === selectedIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={() => {
                            item.onSelect();
                            closePalette();
                          }}
                          className={cn(
                            'flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] transition-colors',
                            active
                              ? 'bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                              : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]/60',
                          )}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <Icon
                              weight="duotone"
                              className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                              aria-hidden="true"
                            />
                            <span className="truncate font-medium">
                              {item.label}
                            </span>
                          </span>
                          <span className="flex shrink-0 items-center gap-2 text-[11px] text-[var(--text-muted)]">
                            <span>{item.meta}</span>
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <footer className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-[11px] text-[var(--text-muted)]">
              <span>Arrow keys to navigate · Enter to open</span>
              <span>ESC to close</span>
            </footer>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

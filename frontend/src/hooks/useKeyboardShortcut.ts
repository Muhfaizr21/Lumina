import { useEffect } from 'react';

interface ShortcutOptions {
  key: string;
  metaOrCtrl?: boolean;
  enabled?: boolean;
  handler: (event: KeyboardEvent) => void;
}

/** Registers a global keyboard shortcut and cleans it up on unmount. */
export function useKeyboardShortcut({
  key,
  metaOrCtrl = false,
  enabled = true,
  handler,
}: ShortcutOptions): void {
  useEffect(() => {
    if (!enabled) return;

    function onKeyDown(event: KeyboardEvent) {
      const matchesKey = event.key.toLowerCase() === key.toLowerCase();
      if (!matchesKey) return;

      if (metaOrCtrl && !(event.metaKey || event.ctrlKey)) {
        return;
      }

      handler(event);
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [key, metaOrCtrl, enabled, handler]);
}

import { useLayout } from '../../context/LayoutContext';
import { useNavigation } from '../../context/NavigationContext';
import { cn } from '../../utils/cn';

/** AdminLTE-inspired compact footer with documentation shortcut and version stamp. */
export function Footer() {
  const { config } = useLayout();
  const { navigate } = useNavigation();

  return (
    <footer
      className={cn(
        'flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-3 text-xs text-[var(--text-muted)]',
        config.fixedFooter && 'sticky bottom-0 z-20',
      )}
    >
      <p>
        <span className="font-semibold text-[var(--text-secondary)]">
          Lumina Admin
        </span>{' '}
        · Modular React &amp; Tailwind v4 Workspace Template
      </p>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate('docs')}
          className="hover:text-[var(--text-primary)] hover:underline"
        >
          Documentation
        </button>
        <span className="tabular-nums">v5.0.0</span>
      </div>
    </footer>
  );
}

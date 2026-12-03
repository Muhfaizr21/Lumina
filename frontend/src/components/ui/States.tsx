import {
  ArrowClockwise,
  CircleNotch,
  Tray,
  Warning,
} from '@phosphor-icons/react';
import { Button } from './Button';

export function LoadingState({
  label = 'Loading workspace data...',
}: {
  label?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="surface-machined flex flex-col items-center justify-center rounded-2xl px-6 py-12 text-center"
    >
      <CircleNotch
        className="h-6 w-6 animate-spin text-[var(--accent-primary)]"
        aria-hidden="true"
      />
      <p className="mt-3 text-sm font-medium text-[var(--text-primary)]">
        {label}
      </p>
      <p className="mt-1 text-xs text-[var(--text-muted)]">
        Fetching latest records and synchronizing view state.
      </p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="bg-hatched flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-strong)] px-6 py-12 text-center">
      <div className="surface-machined flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)]">
        <Tray weight="duotone" className="h-5 w-5" aria-hidden="true" />
      </div>
      <h4 className="mt-3 text-sm font-semibold text-[var(--text-primary)]">
        {title}
      </h4>
      <p className="mt-1 max-w-sm text-xs text-[var(--text-muted)]">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button
          variant="secondary"
          size="sm"
          onClick={onAction}
          className="mt-4"
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export function ErrorState({
  title = 'Failed to load view data',
  description,
  onRetry,
}: {
  title?: string;
  description: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/5 px-6 py-12 text-center"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/15 text-rose-500">
        <Warning weight="duotone" className="h-5 w-5" aria-hidden="true" />
      </div>
      <h4 className="mt-3 text-sm font-semibold text-[var(--text-primary)]">
        {title}
      </h4>
      <p className="mt-1 max-w-sm text-xs text-[var(--text-secondary)]">
        {description}
      </p>
      {onRetry && (
        <Button
          variant="contrast"
          size="sm"
          leftIcon={<ArrowClockwise className="h-3.5 w-3.5" aria-hidden="true" />}
          onClick={onRetry}
          className="mt-4"
        >
          Retry request
        </Button>
      )}
    </div>
  );
}

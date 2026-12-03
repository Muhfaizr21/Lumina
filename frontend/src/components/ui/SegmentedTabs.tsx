import { useId, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from '../../utils/cn';

export interface SegmentedOption<T extends string> {
  id: T;
  label: string;
  icon?: ReactNode;
  count?: number;
}

interface SegmentedTabsProps<T extends string> {
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (next: T) => void;
  size?: 'sm' | 'md';
  ariaLabel?: string;
  className?: string;
}

/** Tactile segmented control with spring-animated sliding pill background. */
export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  size = 'sm',
  ariaLabel,
  className,
}: SegmentedTabsProps<T>) {
  const groupId = useId();

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex flex-wrap items-center gap-0.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1',
        className,
      )}
    >
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={cn(
              'relative inline-flex items-center gap-1.5 rounded-lg font-medium transition-colors',
              size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3.5 py-1.5 text-[13px]',
              active
                ? 'text-[var(--text-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]',
            )}
          >
            {active && (
              <motion.span
                layoutId={`seg-pill-${groupId}`}
                transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                className="absolute inset-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] shadow-2xs"
                aria-hidden="true"
              />
            )}
            {opt.icon && (
              <span className="relative z-10 shrink-0">{opt.icon}</span>
            )}
            <span className="relative z-10">{opt.label}</span>
            {opt.count != null && (
              <span className="tabular-nums relative z-10 rounded bg-[var(--bg-canvas)]/70 px-1.5 py-0 text-[10px] text-[var(--text-muted)]">
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

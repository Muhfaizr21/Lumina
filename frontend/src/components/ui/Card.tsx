import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CaretDown, CaretUp, X } from '@phosphor-icons/react';
import { cn } from '../../utils/cn';

export interface CardProps {
  title?: string;
  subtitle?: string;
  headerAction?: ReactNode;
  collapsible?: boolean;
  removable?: boolean;
  defaultCollapsed?: boolean;
  surface?: 'default' | 'elevated' | 'grid' | 'flat';
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
}

/** Machined surface card with 1px specular top bevel and smooth height collapse. */
export function Card({
  title,
  subtitle,
  headerAction,
  collapsible = false,
  removable = false,
  defaultCollapsed = false,
  surface = 'elevated',
  className,
  bodyClassName,
  children,
}: CardProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [removed, setRemoved] = useState(false);

  if (removed) return null;

  return (
    <section
      className={cn(
        'rounded-2xl transition-colors',
        surface === 'elevated' && 'surface-machined',
        surface === 'grid' && 'surface-machined bg-micro-grid',
        surface === 'default' &&
          'border border-[var(--border-hairline)] bg-[var(--bg-surface)]',
        surface === 'flat' &&
          'border border-[var(--border-hairline)] bg-transparent',
        className,
      )}
    >
      {(title || headerAction || collapsible || removable) && (
        <header className="flex items-center justify-between gap-3 px-5 pt-4 pb-2">
          <div className="min-w-0">
            {title && (
              <h3 className="truncate text-[14px] font-semibold tracking-tight text-[var(--text-primary)]">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
                {subtitle}
              </p>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            {headerAction}
            {collapsible && (
              <button
                type="button"
                onClick={() => setCollapsed((prev) => !prev)}
                aria-expanded={!collapsed}
                aria-label={collapsed ? 'Expand card' : 'Collapse card'}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
              >
                {collapsed ? (
                  <CaretDown className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <CaretUp className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            )}
            {removable && (
              <button
                type="button"
                onClick={() => setRemoved(true)}
                aria-label="Remove card"
                className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors hover:bg-rose-500/10 hover:text-rose-500"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </header>
      )}

      <AnimatePresence initial={false}>
        {!collapsed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div
              className={cn(
                title || headerAction ? 'px-5 pt-2 pb-5' : 'p-5',
                bodyClassName,
              )}
            >
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

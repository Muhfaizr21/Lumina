import { motion } from 'motion/react';
import type { CycleCapacity } from '../../types/workspace';

interface SegmentedCapacityBarProps {
  capacity: CycleCapacity;
}

/** Tessera-inspired Cycle Capacity widget with leader lines and hatched free track. */
export function SegmentedCapacityBar({ capacity }: SegmentedCapacityBarProps) {
  const loggedHours = Math.round(
    (capacity.totalHours * capacity.loggedPct) / 100,
  );
  const plannedHours = Math.round(
    (capacity.totalHours * capacity.plannedPct) / 100,
  );
  const freeHours = Math.max(
    0,
    capacity.totalHours - loggedHours - plannedHours,
  );

  return (
    <div className="space-y-4 pt-1">
      <div className="flex items-baseline gap-2">
        <span className="tabular-nums text-[32px] leading-none font-semibold tracking-tight text-[var(--text-primary)]">
          {capacity.totalHours}h
        </span>
        <span className="text-xs text-[var(--text-muted)]">Team capacity</span>
      </div>

      {/* Leader-line callouts aligned with segment starts */}
      <div className="pt-2">
        <div className="flex w-full text-xs">
          <div
            style={{ width: `${capacity.loggedPct}%` }}
            className="border-l border-[var(--border-strong)] pb-5 pl-2"
          >
            <span className="tabular-nums font-semibold text-[var(--text-primary)]">
              {capacity.loggedPct}%
            </span>{' '}
            <span className="tabular-nums text-[var(--text-muted)]">
              {loggedHours}h
            </span>
          </div>
          <div
            style={{ width: `${capacity.plannedPct}%` }}
            className="border-l border-[var(--border-strong)] pb-5 pl-2"
          >
            <span className="tabular-nums font-semibold text-[var(--text-primary)]">
              {capacity.plannedPct}%
            </span>{' '}
            <span className="tabular-nums text-[var(--text-muted)]">
              {plannedHours}h
            </span>
          </div>
          <div
            style={{ width: `${capacity.freePct}%` }}
            className="border-l border-[var(--border-strong)] pb-5 pl-2"
          >
            <span className="tabular-nums font-semibold text-[var(--text-primary)]">
              {capacity.freePct}%
            </span>{' '}
            <span className="tabular-nums text-[var(--text-muted)]">
              {freeHours}h
            </span>
          </div>
        </div>

        {/* Segmented pill track */}
        <div className="flex h-3 w-full items-center gap-1">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            style={{ width: `${capacity.loggedPct}%`, transformOrigin: 'left' }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="h-full rounded-full bg-blue-500"
            title={`Logged: ${loggedHours}h (${capacity.loggedPct}%)`}
          />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            style={{ width: `${capacity.plannedPct}%`, transformOrigin: 'left' }}
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 28,
              delay: 0.05,
            }}
            className="h-full rounded-full bg-orange-500"
            title={`Planned: ${plannedHours}h (${capacity.plannedPct}%)`}
          />
          <div
            style={{ width: `${capacity.freePct}%` }}
            className="bg-hatched h-full rounded-full border border-[var(--border-strong)]"
            title={`Free: ${freeHours}h (${capacity.freePct}%)`}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-[var(--text-secondary)]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-blue-500" aria-hidden="true" />
          Logged
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-orange-500" aria-hidden="true" />
          Planned
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-400"
            aria-hidden="true"
          />
          Free
        </span>
      </div>
    </div>
  );
}

import { motion } from 'motion/react';
import { ArrowUp } from '@phosphor-icons/react';
import type { TeamMemberMetric } from '../../types/workspace';
import { cn } from '../../utils/cn';
import { Avatar } from '../ui/Avatar';

const BAR_COLORS: Record<TeamMemberMetric['barTone'], string> = {
  emerald: 'bg-emerald-500 text-white',
  amber: 'bg-amber-500 text-zinc-950',
  cobalt: 'bg-blue-500 text-white',
  slate: 'bg-zinc-600 text-zinc-100',
};

interface HatchedBarChartProps {
  items: readonly TeamMemberMetric[];
  targetPct?: number;
}

/** Tessera-style vertical team performance chart on hatched field with target line. */
export function HatchedBarChart({
  items,
  targetPct = 70,
}: HatchedBarChartProps) {
  return (
    <div className="pt-2">
      <div className="bg-hatched relative h-44 rounded-xl border border-[var(--border-hairline)] px-3 pt-4 pb-0">
        {/* Dashed Target 70% threshold */}
        <div
          style={{ bottom: `${targetPct}%` }}
          className="pointer-events-none absolute inset-x-0 z-10 flex items-center justify-end border-t border-dashed border-[var(--border-strong)] pr-2"
        >
          <span className="-mt-5 rounded-md bg-[var(--bg-elevated)]/90 px-1.5 py-0.5 text-[10.5px] font-medium text-[var(--text-muted)]">
            Target {targetPct}%
          </span>
        </div>

        <div className="grid h-full grid-cols-4 items-end gap-3">
          {items.map((member, index) => (
            <div
              key={member.id}
              className="relative flex h-full flex-col items-center justify-end"
            >
              {member.deltaLabel && (
                <span
                  style={{
                    bottom: `calc(${Math.min(member.completionRate + 4, 82)}%)`,
                  }}
                  className="tabular-nums absolute left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-0.5 rounded-full bg-[var(--cta-bg)] px-2 py-0.5 text-[10.5px] font-semibold whitespace-nowrap text-[var(--cta-fg)] shadow-md"
                >
                  <ArrowUp weight="bold" className="h-2.5 w-2.5" aria-hidden="true" />
                  {member.deltaLabel.replace('+', '')}
                </span>
              )}

              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                style={{
                  height: `${member.completionRate}%`,
                  transformOrigin: 'bottom',
                }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 26,
                  delay: index * 0.04,
                }}
                className={cn(
                  'flex w-full items-end justify-start rounded-t-xl px-2.5 pb-2 text-xs font-semibold tabular-nums shadow-xs',
                  BAR_COLORS[member.barTone],
                )}
              >
                {member.completionRate}%
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2">
        {items.map((member) => (
          <div
            key={member.id}
            className="flex items-center justify-center gap-1.5 truncate text-xs text-[var(--text-secondary)]"
          >
            <Avatar initials={member.initials} name={member.name} size="xs" />
            <span className="truncate font-medium">{member.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

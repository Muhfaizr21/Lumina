import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { ChartTooltip } from './ChartTooltip';

export interface DonutSegment {
  label: string;
  value: number;
  color: string;
}

/** Padded rounded Recharts Donut chart with single-line proportional legend bars. */
export function DonutChart({ segments }: { segments: readonly DonutSegment[] }) {
  const total = segments.reduce((acc, s) => acc + s.value, 0) || 1;
  const chartData = segments.map((s) => ({
    name: s.label,
    value: s.value,
    color: s.color,
  }));

  return (
    <div className="space-y-4">
      <div className="relative mx-auto h-[176px] w-[176px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={<ChartTooltip />} />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={56}
              outerRadius={80}
              paddingAngle={4}
              cornerRadius={6}
              stroke="none"
              animationDuration={320}
            >
              {chartData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="tabular-nums text-xl font-semibold tracking-tight text-[var(--text-primary)]">
            {total.toLocaleString()}
          </span>
          <span className="text-[11px] text-[var(--text-muted)]">Total</span>
        </div>
      </div>

      <ul className="space-y-2.5 text-xs">
        {segments.map((seg) => {
          const pct = Math.round((seg.value / total) * 100);
          return (
            <li key={seg.label} className="space-y-1">
              <div className="flex items-center justify-between gap-3">
                <span className="flex min-w-0 items-center gap-2 truncate text-[var(--text-secondary)]">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: seg.color }}
                    aria-hidden="true"
                  />
                  <span className="truncate font-medium text-[var(--text-primary)]">
                    {seg.label}
                  </span>
                </span>
                <span className="tabular-nums shrink-0 text-[var(--text-secondary)]">
                  <strong className="font-semibold text-[var(--text-primary)]">
                    {seg.value.toLocaleString()}
                  </strong>{' '}
                  <span className="text-[var(--text-muted)]">({pct}%)</span>
                </span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${pct}%`, backgroundColor: seg.color }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

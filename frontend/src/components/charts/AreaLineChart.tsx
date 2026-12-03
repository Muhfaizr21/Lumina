import { useId } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ChartTooltip } from './ChartTooltip';

export interface SeriesPoint {
  label: string;
  value: number;
  secondary?: number;
}

interface AreaLineChartProps {
  data: readonly SeriesPoint[];
  height?: number;
  primaryLabel?: string;
  secondaryLabel?: string;
  accentColor?: string;
  unit?: string;
}

/** Smooth monotone Recharts AreaChart with dual series, formatted axes, and floating tooltip. */
export function AreaLineChart({
  data,
  height = 260,
  primaryLabel = 'Current',
  secondaryLabel = 'Baseline',
  accentColor = '#3b82f6',
  unit = '',
}: AreaLineChartProps) {
  const gradId = useId().replace(/:/g, '');
  const hasSecondary = data.some((d) => d.secondary != null);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-4 text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: accentColor }}
              aria-hidden="true"
            />
            {primaryLabel}
          </span>
          {hasSecondary && (
            <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
              <span
                className="h-2 w-2 rounded-full bg-zinc-500"
                aria-hidden="true"
              />
              {secondaryLabel}
            </span>
          )}
        </div>
      </div>

      <div style={{ height }} className="w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={[...data]}
            margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
          >
            <defs>
              <linearGradient id={`area-${gradId}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={accentColor} stopOpacity={0.32} />
                <stop offset="95%" stopColor={accentColor} stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="var(--chart-grid)"
            />

            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tick={{ fill: 'var(--chart-tick)', fontSize: 11 }}
              dy={6}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: 'var(--chart-tick)', fontSize: 11 }}
              tickFormatter={(v: number) =>
                v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v)
              }
            />

            <Tooltip
              cursor={{
                stroke: 'var(--border-strong)',
                strokeWidth: 1,
                strokeDasharray: '4 4',
              }}
              content={<ChartTooltip unit={unit} />}
            />

            {hasSecondary && (
              <Area
                type="monotone"
                dataKey="secondary"
                name={secondaryLabel}
                stroke="#71717a"
                strokeWidth={1.75}
                strokeDasharray="4 4"
                fill="none"
                dot={false}
                animationDuration={360}
                activeDot={{ r: 4, strokeWidth: 0, fill: '#a1a1aa' }}
              />
            )}

            <Area
              type="monotone"
              dataKey="value"
              name={primaryLabel}
              stroke={accentColor}
              strokeWidth={2.25}
              fill={`url(#area-${gradId})`}
              dot={false}
              animationDuration={360}
              activeDot={{
                r: 4.5,
                fill: accentColor,
                stroke: 'var(--bg-elevated)',
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

interface TooltipPayloadEntry {
  name?: string;
  value?: number | string;
  color?: string;
  dataKey?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  label?: string;
  unit?: string;
}

/** High-craft floating tooltip shared across all Recharts visualizations. */
export function ChartTooltip({
  active,
  payload,
  label,
  unit = '',
}: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div
      style={{ backgroundColor: 'var(--tooltip-bg)' }}
      className="min-w-[148px] rounded-xl border border-[var(--border-strong)] p-2.5 shadow-xl backdrop-blur-md"
    >
      {label && (
        <p className="mb-1.5 border-b border-[var(--border-hairline)] pb-1 text-[11px] font-semibold text-[var(--text-primary)]">
          {label}
        </p>
      )}
      <div className="space-y-1">
        {payload.map((entry, idx) => (
          <div
            key={`${entry.dataKey ?? entry.name ?? idx}`}
            className="flex items-center justify-between gap-4 text-xs"
          >
            <span className="flex items-center gap-1.5 text-[var(--text-secondary)]">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: entry.color ?? '#3b82f6' }}
              />
              {entry.name}
            </span>
            <span className="tabular-nums font-semibold text-[var(--text-primary)]">
              {typeof entry.value === 'number'
                ? entry.value.toLocaleString()
                : entry.value}
              {unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

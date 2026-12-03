import { useId } from 'react';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';

/** Smooth mini Recharts sparkline with gradient fill for KPI cards. */
export function SparklineChart({
  values,
  color = '#3b82f6',
}: {
  values: readonly number[];
  color?: string;
}) {
  const gradId = useId().replace(/:/g, '');
  const data = values.map((v, i) => ({ idx: i, v }));

  return (
    <div className="h-10 w-24 shrink-0" aria-hidden="true">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 2, right: 2, left: 2, bottom: 2 }}>
          <defs>
            <linearGradient id={`spark-${gradId}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.32} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={2}
            fill={`url(#spark-${gradId})`}
            dot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

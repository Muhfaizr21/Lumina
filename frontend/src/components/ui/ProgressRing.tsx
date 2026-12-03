interface ProgressRingProps {
  value: number;
  count: number;
  strokeClass?: string;
  size?: number;
}

/** Circular status indicator with embedded item count for workload strips. */
export function ProgressRing({
  value,
  count,
  strokeClass = 'text-blue-500',
  size = 28,
}: ProgressRingProps) {
  const strokeWidth = 2.5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, value));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-[var(--border-hairline)]"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={strokeClass}
        />
      </svg>
      <span className="tabular-nums absolute text-[11px] font-semibold text-[var(--text-primary)]">
        {count}
      </span>
    </div>
  );
}

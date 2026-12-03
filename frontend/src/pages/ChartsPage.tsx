import {
  Bar,
  BarChart,
  CartesianGrid,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AreaLineChart } from '../components/charts/AreaLineChart';
import { ChartTooltip } from '../components/charts/ChartTooltip';
import { DonutChart } from '../components/charts/DonutChart';
import { HatchedBarChart } from '../components/charts/HatchedBarChart';
import { SegmentedCapacityBar } from '../components/charts/SegmentedCapacityBar';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import {
  CYCLE_CAPACITY_SAMPLE,
  TEAM_PERFORMANCE_SAMPLE,
} from '../data/sampleWorkspaceData';

const MONTHLY_POINTS = [
  { label: 'Jul', value: 34, secondary: 28 },
  { label: 'Aug', value: 45, secondary: 32 },
  { label: 'Sep', value: 41, secondary: 38 },
  { label: 'Oct', value: 62, secondary: 45 },
  { label: 'Nov', value: 78, secondary: 54 },
  { label: 'Dec', value: 89, secondary: 61 },
];

const MODULE_SHARE = [
  { label: 'Core Shell', value: 42, color: '#3b82f6' },
  { label: 'RBAC & Auth', value: 26, color: '#22c55e' },
  { label: 'Forms & Tables', value: 21, color: '#f59e0b' },
  { label: 'Mailbox App', value: 11, color: '#71717a' },
];

const GROUPED_BAR_DATA = [
  { sprint: 'S10', planned: 32, shipped: 29 },
  { sprint: 'S11', planned: 36, shipped: 35 },
  { sprint: 'S12', planned: 40, shipped: 38 },
  { sprint: 'S13', planned: 38, shipped: 41 },
  { sprint: 'S14', planned: 44, shipped: 42 },
];

const RADAR_DATA = [
  { axis: 'Accessibility', score: 96 },
  { axis: 'Latency', score: 91 },
  { axis: 'Test Coverage', score: 84 },
  { axis: 'Type Safety', score: 98 },
  { axis: 'Bundle Budget', score: 88 },
  { axis: 'UX Resilience', score: 94 },
];

/** Comprehensive Recharts & Bespoke Visualization Suite. */
export function ChartsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
            Charts &amp; Data Visualization
          </h1>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Recharts monotone curves, grouped bars, radar telemetry, padded donuts, and hatched capacity tracks.
          </p>
        </div>
        <Badge tone="neutral">Sample dataset</Badge>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card
          title="Completed deliverables per month"
          subtitle="Monotone area trend vs. prior cycle baseline"
          surface="elevated"
          collapsible
          className="lg:col-span-7"
        >
          <AreaLineChart
            data={MONTHLY_POINTS}
            height={252}
            primaryLabel="Delivered"
            secondaryLabel="Baseline"
          />
        </Card>

        <Card
          title="Engineering quality radar"
          subtitle="Multi-axis audit across 6 release dimensions"
          surface="elevated"
          collapsible
          className="lg:col-span-5"
        >
          <div className="h-[252px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={RADAR_DATA} cx="50%" cy="50%" outerRadius="72%">
                <PolarGrid stroke="var(--chart-grid)" />
                <PolarAngleAxis
                  dataKey="axis"
                  tick={{ fill: 'var(--chart-tick)', fontSize: 11 }}
                />
                <Tooltip content={<ChartTooltip />} />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fill="#3b82f6"
                  fillOpacity={0.25}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card
          title="Planned vs. shipped sprint points"
          subtitle="Grouped Recharts BarChart across 5 sprints"
          surface="elevated"
          collapsible
          className="lg:col-span-6"
        >
          <div className="h-[236px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={GROUPED_BAR_DATA}
                margin={{ top: 10, right: 8, left: -18, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="var(--chart-grid)"
                />
                <XAxis
                  dataKey="sprint"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: 'var(--chart-tick)', fontSize: 11 }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: 'var(--chart-tick)', fontSize: 11 }}
                />
                <Tooltip content={<ChartTooltip />} />
                <Bar
                  dataKey="planned"
                  name="Planned"
                  fill="#52525b"
                  radius={[5, 5, 0, 0]}
                  barSize={20}
                />
                <Bar
                  dataKey="shipped"
                  name="Shipped"
                  fill="#22c55e"
                  radius={[5, 5, 0, 0]}
                  barSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card
          title="Team performance vs. 70% target"
          subtitle="Hatched capacity column tracks"
          surface="elevated"
          collapsible
          className="lg:col-span-6"
        >
          <HatchedBarChart items={TEAM_PERFORMANCE_SAMPLE} />
        </Card>

        <Card
          title="Allocation by product module"
          subtitle="Padded donut with proportional bars"
          surface="elevated"
          collapsible
          className="lg:col-span-5"
        >
          <DonutChart segments={MODULE_SHARE} />
        </Card>

        <Card
          title="Sprint capacity allocation"
          subtitle="Leader-line callouts and hatched free reserve"
          surface="elevated"
          collapsible
          className="lg:col-span-7"
        >
          <SegmentedCapacityBar capacity={CYCLE_CAPACITY_SAMPLE} />
        </Card>
      </div>
    </div>
  );
}

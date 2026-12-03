import { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Browser,
  ChartLineUp,
  Cpu,
  GlobeHemisphereWest,
  Package,
  Pulse,
  ShoppingBagOpen,
  UsersThree,
} from '@phosphor-icons/react';
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AreaLineChart } from '../components/charts/AreaLineChart';
import { ChartTooltip } from '../components/charts/ChartTooltip';
import { DonutChart } from '../components/charts/DonutChart';
import { SparklineChart } from '../components/charts/SparklineChart';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { DataTable } from '../components/ui/DataTable';
import { SegmentedTabs } from '../components/ui/SegmentedTabs';
import { useWorkspaceData } from '../context/WorkspaceDataContext';
import type { ColumnDef } from '../types/table';
import type { WorkItem } from '../types/workspace';

type RangeKey = '24h' | '7d' | '30d' | '90d';

const ANALYTICS_BY_RANGE: Record<
  RangeKey,
  {
    sessions: string;
    throughput: string;
    seats: string;
    completion: string;
    series: { label: string; value: number; secondary: number }[];
  }
> = {
  '24h': {
    sessions: '618',
    throughput: '912',
    seats: '34',
    completion: '86.4%',
    series: [
      { label: '00:00', value: 380, secondary: 310 },
      { label: '04:00', value: 420, secondary: 360 },
      { label: '08:00', value: 790, secondary: 640 },
      { label: '12:00', value: 980, secondary: 810 },
      { label: '16:00', value: 1120, secondary: 890 },
      { label: '20:00', value: 860, secondary: 720 },
    ],
  },
  '7d': {
    sessions: '2,490',
    throughput: '842',
    seats: '38',
    completion: '84.2%',
    series: [
      { label: 'Mon', value: 1420, secondary: 1180 },
      { label: 'Tue', value: 1780, secondary: 1320 },
      { label: 'Wed', value: 1640, secondary: 1410 },
      { label: 'Thu', value: 2240, secondary: 1690 },
      { label: 'Fri', value: 2590, secondary: 1850 },
      { label: 'Sat', value: 1980, secondary: 1510 },
      { label: 'Sun', value: 2380, secondary: 1740 },
    ],
  },
  '30d': {
    sessions: '9,840',
    throughput: '904',
    seats: '42',
    completion: '88.1%',
    series: [
      { label: 'W1', value: 6400, secondary: 5200 },
      { label: 'W2', value: 7800, secondary: 6100 },
      { label: 'W3', value: 8200, secondary: 7100 },
      { label: 'W4', value: 9840, secondary: 7900 },
    ],
  },
  '90d': {
    sessions: '28,410',
    throughput: '946',
    seats: '48',
    completion: '90.5%',
    series: [
      { label: 'Oct', value: 18400, secondary: 15100 },
      { label: 'Nov', value: 23900, secondary: 19400 },
      { label: 'Dec', value: 28410, secondary: 22800 },
    ],
  },
};

const TRAFFIC_SEGMENTS = [
  { label: 'Direct Workspace', value: 420, color: '#3b82f6' },
  { label: 'API & CLI SDK', value: 310, color: '#22c55e' },
  { label: 'Mobile Web', value: 185, color: '#f59e0b' },
  { label: 'Webhook Relays', value: 95, color: '#71717a' },
];

const ENDPOINT_LATENCY = [
  { route: 'GET /v2/workspace/summary', p50: '24ms', p95: '68ms', errorRate: '0.02%', health: 98 },
  { route: 'POST /v2/work-items/batch', p50: '41ms', p95: '112ms', errorRate: '0.08%', health: 95 },
  { route: 'GET /v2/rbac/permissions', p50: '18ms', p95: '44ms', errorRate: '0.00%', health: 100 },
  { route: 'POST /v2/analytics/export', p50: '86ms', p95: '215ms', errorRate: '0.19%', health: 89 },
];

const CLIENT_ENVIRONMENTS = [
  { name: 'macOS Desktop App', region: 'Jakarta · SIN-1', share: 48, color: 'bg-blue-500' },
  { name: 'Chromium / Safari Web', region: 'Global Edge', share: 32, color: 'bg-emerald-500' },
  { name: 'Headless API Tokens', region: 'AWS ap-southeast-1', share: 14, color: 'bg-amber-500' },
  { name: 'iOS Mobile Companion', region: 'APAC', share: 6, color: 'bg-zinc-500' },
];

const COMMERCE_COMPOSED = [
  { week: 'W1', fulfilled: 64, queued: 18, conversion: 68 },
  { week: 'W2', fulfilled: 78, queued: 15, conversion: 72 },
  { week: 'W3', fulfilled: 72, queued: 21, conversion: 70 },
  { week: 'W4', fulfilled: 94, queued: 14, conversion: 79 },
  { week: 'W5', fulfilled: 108, queued: 12, conversion: 84 },
  { week: 'W6', fulfilled: 124, queued: 9, conversion: 89 },
];

/** High-density AdminLTE v2 Analytics Dashboard powered by Recharts. */
export function DashboardAnalyticsPage() {
  const [range, setRange] = useState<RangeKey>('7d');
  const current = ANALYTICS_BY_RANGE[range];

  const kpis = [
    {
      label: 'Active Sessions',
      value: current.sessions,
      delta: '+14.2%',
      positive: true,
      icon: GlobeHemisphereWest,
      iconColor: 'text-blue-400',
      stroke: '#3b82f6',
      series: [18, 24, 21, 29, 34, 31, 39],
    },
    {
      label: 'Throughput / min',
      value: current.throughput,
      delta: '+8.4%',
      positive: true,
      icon: Pulse,
      iconColor: 'text-emerald-400',
      stroke: '#22c55e',
      series: [42, 48, 45, 53, 61, 58, 67],
    },
    {
      label: 'Provisioned Seats',
      value: current.seats,
      delta: '+5.6%',
      positive: true,
      icon: UsersThree,
      iconColor: 'text-amber-400',
      stroke: '#f59e0b',
      series: [28, 30, 31, 33, 35, 36, 38],
    },
    {
      label: 'SLA Adherence',
      value: current.completion,
      delta: '-0.8%',
      positive: false,
      icon: ChartLineUp,
      iconColor: 'text-sky-400',
      stroke: '#38bdf8',
      series: [88, 87, 89, 86, 85, 86, 84],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
              Analytics &amp; Telemetry (v2)
            </h1>
            <Badge tone="neutral">Sample dataset</Badge>
          </div>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Request throughput, channel attribution, and API latency percentiles.
          </p>
        </div>

        <SegmentedTabs
          ariaLabel="Select analytics time window"
          value={range}
          onChange={setRange}
          options={[
            { id: '24h', label: '24h' },
            { id: '7d', label: '7d' },
            { id: '30d', label: '30d' },
            { id: '90d', label: '90d' },
          ]}
        />
      </div>

      {/* 4 KPI Cards with Smooth Recharts Sparklines */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label} surface="elevated" bodyClassName="p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  {kpi.label}
                </span>
                <Icon
                  weight="duotone"
                  className={`h-4 w-4 ${kpi.iconColor}`}
                  aria-hidden="true"
                />
              </div>

              <div className="mt-3 flex items-end justify-between gap-2">
                <div>
                  <p className="tabular-nums text-[26px] leading-none font-semibold tracking-tight text-[var(--text-primary)]">
                    {kpi.value}
                  </p>
                  <p
                    className={`mt-2 inline-flex items-center gap-0.5 text-[11px] font-medium ${
                      kpi.positive ? 'text-emerald-500' : 'text-amber-500'
                    }`}
                  >
                    {kpi.positive ? (
                      <ArrowUpRight weight="bold" className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <ArrowDownRight weight="bold" className="h-3 w-3" aria-hidden="true" />
                    )}
                    <span>{kpi.delta}</span>
                    <span className="ml-1 text-[var(--text-muted)]">vs prior</span>
                  </p>
                </div>
                <SparklineChart values={kpi.series} color={kpi.stroke} />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Primary Charts Row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card
          title="Request volume vs. prior baseline"
          subtitle={`Smooth monotone telemetry across ${range} window`}
          surface="elevated"
          collapsible
          className="lg:col-span-8"
        >
          <AreaLineChart
            data={current.series}
            height={268}
            primaryLabel="Current window"
            secondaryLabel="Baseline"
          />
        </Card>

        <Card
          title="Traffic channel breakdown"
          subtitle="Attributed client origins"
          surface="elevated"
          collapsible
          className="lg:col-span-4"
        >
          <DonutChart segments={TRAFFIC_SEGMENTS} />
        </Card>
      </div>

      {/* Operational Depth Row (Latency + Environments) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card
          title="Endpoint latency percentiles"
          subtitle="p50 and p95 response budgets across core routes"
          surface="elevated"
          headerAction={<Cpu className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />}
          className="lg:col-span-7"
        >
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] text-[var(--text-muted)]">
                  <th className="pb-2.5 font-medium">Route</th>
                  <th className="pb-2.5 text-right font-medium">p50</th>
                  <th className="pb-2.5 text-right font-medium">p95</th>
                  <th className="pb-2.5 text-right font-medium">Err %</th>
                  <th className="pb-2.5 pl-4 text-right font-medium">Apdex</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {ENDPOINT_LATENCY.map((ep) => (
                  <tr key={ep.route}>
                    <td className="font-mono-code py-2.5 pr-3 text-[11.5px] text-[var(--text-primary)]">
                      {ep.route}
                    </td>
                    <td className="tabular-nums py-2.5 text-right text-[var(--text-secondary)]">
                      {ep.p50}
                    </td>
                    <td className="tabular-nums py-2.5 text-right font-medium text-[var(--text-primary)]">
                      {ep.p95}
                    </td>
                    <td className="tabular-nums py-2.5 text-right text-emerald-500">
                      {ep.errorRate}
                    </td>
                    <td className="py-2.5 pl-4">
                      <div className="flex items-center justify-end gap-2">
                        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                          <div
                            className="h-full rounded-full bg-emerald-500"
                            style={{ width: `${ep.health}%` }}
                          />
                        </div>
                        <span className="tabular-nums w-8 text-right font-medium text-[var(--text-primary)]">
                          {ep.health}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card
          title="Client runtimes & edge regions"
          subtitle="Active session share by platform"
          surface="elevated"
          headerAction={<Browser className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />}
          className="lg:col-span-5"
        >
          <ul className="space-y-3.5 text-xs">
            {CLIENT_ENVIRONMENTS.map((env) => (
              <li key={env.name} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">
                      {env.name}
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      {env.region}
                    </p>
                  </div>
                  <span className="tabular-nums font-semibold text-[var(--text-primary)]">
                    {env.share}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                  <div
                    className={`h-full rounded-full ${env.color}`}
                    style={{ width: `${env.share}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}

/** AdminLTE v3 Commerce & Operations Dashboard with Recharts ComposedChart. */
export function DashboardCommercePage() {
  const { workItems } = useWorkspaceData();

  const columns: ColumnDef<WorkItem>[] = [
    { key: 'code', header: 'Code', sortable: true },
    { key: 'title', header: 'Deliverable', sortable: true },
    { key: 'project', header: 'Module', sortable: true },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (row) => (
        <Badge
          tone={
            row.status === 'completed'
              ? 'success'
              : row.status === 'working'
                ? 'info'
                : 'neutral'
          }
          withDot
        >
          {row.status.replace('_', ' ')}
        </Badge>
      ),
    },
    { key: 'dueDate', header: 'Target Date', align: 'right', sortable: true },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
            Operations &amp; Commerce (v3)
          </h1>
          <p className="text-xs text-[var(--text-muted)]">
            Weekly fulfillment velocity, conversion curve, and active deliverables.
          </p>
        </div>
        <Badge tone="neutral">Sample dataset</Badge>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card
          title="Fulfilled vs. queued orders & SLA rate"
          subtitle="Combined bar volume and smooth SLA percentage curve"
          surface="elevated"
          className="lg:col-span-8"
        >
          <div className="h-[256px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={COMMERCE_COMPOSED}
                margin={{ top: 10, right: 8, left: -16, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="var(--chart-grid)"
                />
                <XAxis
                  dataKey="week"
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
                  dataKey="fulfilled"
                  name="Fulfilled"
                  fill="#3b82f6"
                  radius={[6, 6, 0, 0]}
                  barSize={24}
                />
                <Bar
                  dataKey="queued"
                  name="Queued"
                  fill="#52525b"
                  radius={[6, 6, 0, 0]}
                  barSize={24}
                />
                <Line
                  type="monotone"
                  dataKey="conversion"
                  name="SLA %"
                  stroke="#22c55e"
                  strokeWidth={2.25}
                  dot={{ r: 3.5, fill: '#22c55e', strokeWidth: 0 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card
          title="Pipeline health"
          subtitle="Operational checkpoints"
          surface="elevated"
          className="lg:col-span-4"
        >
          <div className="space-y-3">
            {[
              { label: 'Orders queued', value: '128', note: 'Ready for batch', icon: ShoppingBagOpen, tone: 'text-blue-400 bg-blue-500/12' },
              { label: 'On-time dispatch', value: '96.4%', note: 'Above 95% target', icon: Package, tone: 'text-emerald-400 bg-emerald-500/12' },
              { label: 'Pending QA checks', value: '9', note: '2 high priority', icon: Pulse, tone: 'text-amber-400 bg-amber-500/12' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5"
                >
                  <div className="flex items-center gap-3">
                    <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.tone}`}>
                      <Icon weight="duotone" className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[var(--text-primary)]">
                        {item.label}
                      </p>
                      <p className="text-[11px] text-[var(--text-muted)]">
                        {item.note}
                      </p>
                    </div>
                  </div>
                  <span className="tabular-nums text-base font-semibold text-[var(--text-primary)]">
                    {item.value}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <Card title="Recent operational deliverables" surface="elevated">
        <DataTable
          data={workItems}
          columns={columns}
          rowKey={(r) => r.id}
          exportFilename="lumina-operations.csv"
          pageSize={5}
        />
      </Card>
    </div>
  );
}

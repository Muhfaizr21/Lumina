import { useState } from 'react';
import {
  CheckCircle,
  Info,
  Stack,
  Warning,
  WarningCircle,
} from '@phosphor-icons/react';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { SegmentedTabs } from '../components/ui/SegmentedTabs';
import { useToast } from '../context/ToastContext';
import { cn } from '../utils/cn';

/** AdminLTE UI Elements showcase with Phosphor duotone icons and SegmentedTabs. */
export function UIElementsPage() {
  const { pushToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'tokens'>(
    'overview',
  );
  const [sliderVal, setSliderVal] = useState(64);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
          UI Elements
        </h1>
        <p className="mt-0.5 text-xs text-[var(--text-muted)]">
          Buttons, semantic alerts, modals, segmented tabs, timeline, sliders, and ribbons.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Buttons & Toasts */}
        <Card
          title="Buttons & Sonner Feedback"
          subtitle="Tactile spring press and accessible focus"
          surface="elevated"
        >
          <div className="flex flex-wrap gap-2">
            <Button
              variant="contrast"
              onClick={() =>
                pushToast({ tone: 'success', title: 'Primary action saved' })
              }
            >
              Contrast CTA
            </Button>
            <Button
              variant="accent"
              onClick={() =>
                pushToast({ tone: 'info', title: 'Accent action triggered' })
              }
            >
              Accent
            </Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button
              variant="danger"
              onClick={() =>
                pushToast({
                  tone: 'warning',
                  title: 'Destructive confirmation required',
                })
              }
            >
              Danger
            </Button>
            <Button variant="contrast" disabled>
              Disabled
            </Button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-hairline)] pt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setModalOpen(true)}
            >
              Open Dialog Modal
            </Button>
            <Badge tone="info" withDot>
              Info Status
            </Badge>
            <Badge tone="success" withDot>
              Active
            </Badge>
            <Badge tone="warning" withDot>
              Pending
            </Badge>
            <Badge tone="danger" withDot>
              Blocked
            </Badge>
          </div>
        </Card>

        {/* Alerts & Callouts */}
        <Card
          title="Alerts & Callouts"
          subtitle="Paired with Phosphor duotone icons and high-contrast text"
          surface="elevated"
        >
          <div className="space-y-2.5 text-xs">
            {[
              {
                tone: 'border-blue-500/25 bg-blue-500/8 text-blue-600 dark:text-blue-300',
                icon: Info,
                title: 'Deployment window scheduled',
                body: 'Production sync runs daily at 02:00 WIB.',
              },
              {
                tone: 'border-emerald-500/25 bg-emerald-500/8 text-emerald-700 dark:text-emerald-300',
                icon: CheckCircle,
                title: 'Contrast check passed',
                body: 'All theme surfaces meet WCAG AA ratios.',
              },
              {
                tone: 'border-amber-500/25 bg-amber-500/8 text-amber-700 dark:text-amber-300',
                icon: Warning,
                title: 'Token rotation due soon',
                body: 'API key expires in 5 days.',
              },
              {
                tone: 'border-rose-500/25 bg-rose-500/8 text-rose-700 dark:text-rose-300',
                icon: WarningCircle,
                title: 'Webhook endpoint unreachable',
                body: 'Last delivery returned HTTP 503.',
              },
            ].map((alert) => {
              const Icon = alert.icon;
              return (
                <div
                  key={alert.title}
                  className={cn(
                    'flex items-start gap-2.5 rounded-xl border p-3',
                    alert.tone,
                  )}
                >
                  <Icon
                    weight="duotone"
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">{alert.title}</p>
                    <p className="mt-0.5 opacity-90">{alert.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Tabs & Slider */}
        <Card
          title="Segmented Tabs & Sliders"
          subtitle="Spring pill tabs and range input"
          surface="elevated"
        >
          <SegmentedTabs
            ariaLabel="UI Element specs"
            value={activeTab}
            onChange={setActiveTab}
            options={[
              { id: 'overview', label: 'Overview' },
              { id: 'specs', label: 'Specs' },
              { id: 'tokens', label: 'Tokens' },
            ]}
          />

          <div className="py-4 text-xs leading-relaxed text-[var(--text-secondary)]">
            {activeTab === 'overview' &&
              'Segmented controls glide with spring physics while keeping secondary details one click away.'}
            {activeTab === 'specs' &&
              'Supports keyboard navigation, focus-visible rings, and WCAG AA contrast.'}
            {activeTab === 'tokens' &&
              'All colors bind directly to True Carbon and Warm Alabaster CSS custom properties.'}
          </div>

          <div className="space-y-2 border-t border-[var(--border-hairline)] pt-4">
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="ui-range"
                className="font-medium text-[var(--text-primary)]"
              >
                Concurrency limit
              </label>
              <span className="tabular-nums font-semibold text-[var(--text-primary)]">
                {sliderVal}%
              </span>
            </div>
            <input
              id="ui-range"
              type="range"
              min={0}
              max={100}
              value={sliderVal}
              onChange={(e) => setSliderVal(Number(e.target.value))}
              className="w-full accent-blue-500"
            />
          </div>
        </Card>

        {/* Timeline & Ribbon Card */}
        <Card
          title="Timeline & Ribbon"
          subtitle="Release audit milestones"
          surface="elevated"
          headerAction={<Badge tone="info">v5.0</Badge>}
        >
          <ol className="relative space-y-4 border-l border-[var(--border-hairline)] pl-4 text-xs">
            {[
              {
                time: '10:30 WIB',
                title: 'True Carbon tokens frozen',
                detail: 'Light and dark palettes validated against AA.',
              },
              {
                time: '11:15 WIB',
                title: 'TanStack v9 & dnd-kit integrated',
                detail: 'Multi-select grid and sortable Kanban lanes.',
              },
              {
                time: '12:00 WIB',
                title: 'Recharts suite verified',
                detail: 'Monotone curves, radar, and padded donuts.',
              },
            ].map((step) => (
              <li key={step.time} className="relative">
                <span
                  className="absolute top-1 -left-[21px] h-2.5 w-2.5 rounded-full border-2 border-[var(--bg-elevated)] bg-blue-500"
                  aria-hidden="true"
                />
                <p className="font-mono-code text-[11px] text-[var(--text-muted)]">
                  {step.time}
                </p>
                <p className="mt-0.5 font-semibold text-[var(--text-primary)]">
                  {step.title}
                </p>
                <p className="mt-0.5 text-[var(--text-secondary)]">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>

          <div className="relative mt-5 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
            <span className="absolute top-2.5 -right-7 rotate-45 bg-blue-600 px-8 py-0.5 text-[10px] font-semibold text-white">
              FEATURED
            </span>
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
              <Stack
                weight="duotone"
                className="h-4 w-4 text-blue-400"
                aria-hidden="true"
              />
              <span>Ribbon Component</span>
            </div>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Corner ribbon accent for highlighted modules or release tiers.
            </p>
          </div>
        </Card>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Confirm action"
        description="Modals support Escape dismissal, backdrop click, and accessible labels."
        size="sm"
      >
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          This dialog demonstrates the accessible modal primitive shared across
          Lumina workflows.
        </p>
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setModalOpen(false)}>
            Close
          </Button>
          <Button
            variant="contrast"
            onClick={() => {
              setModalOpen(false);
              pushToast({ tone: 'success', title: 'Action confirmed' });
            }}
          >
            Confirm
          </Button>
        </div>
      </Modal>
    </div>
  );
}

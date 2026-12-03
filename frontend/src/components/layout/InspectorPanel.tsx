import { useState } from 'react';
import {
  ChatCircleDots,
  ClockCountdown,
  PencilSimple,
  PresentationChart,
  SealCheck,
  ShareNetwork,
  Sparkle,
  UserPlus,
  UsersThree,
  X,
} from '@phosphor-icons/react';
import { UPCOMING_EVENTS_SAMPLE } from '../../data/sampleWorkspaceData';
import { useNavigation } from '../../context/NavigationContext';
import { useToast } from '../../context/ToastContext';
import { useWorkspaceData } from '../../context/WorkspaceDataContext';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';

interface InspectorPanelProps {
  visible: boolean;
  onClose: () => void;
  onOpenNewWorkItem: () => void;
}

const EVENT_ICON = {
  review: { icon: ClockCountdown, tone: 'bg-blue-500/15 text-blue-400' },
  demo: { icon: PresentationChart, tone: 'bg-amber-500/15 text-amber-400' },
  standup: { icon: UsersThree, tone: 'bg-emerald-500/15 text-emerald-400' },
} as const;

/** Contextual right-hand Tessera inspector with aurora profile banner, hatched sprint bar, and recap card. */
export function InspectorPanel({
  visible,
  onClose,
  onOpenNewWorkItem,
}: InspectorPanelProps) {
  const { navigate } = useNavigation();
  const { pushToast } = useToast();
  const { workItems } = useWorkspaceData();
  const [recapText, setRecapText] = useState<string | null>(null);

  if (!visible) return null;

  const total = workItems.length || 1;
  const completed = workItems.filter((w) => w.status === 'completed').length;
  const working = workItems.filter((w) => w.status === 'working').length;
  const urgent = workItems.filter((w) => w.priority === 'urgent').length;
  const sprintPct = Math.max(
    18,
    Math.min(100, Math.round(((completed + working * 0.65) / total) * 100)),
  );

  function handleGenerateRecap() {
    setRecapText(
      `${completed} items closed, ${working} actively progressing, and ${urgent} high-priority item${urgent === 1 ? '' : 's'} tracked before standup.`,
    );
    pushToast({
      tone: 'success',
      title: 'Weekly recap generated',
      description: 'Summarized from live workspace items.',
    });
  }

  function handleShareProfile() {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    pushToast({
      tone: 'info',
      title: 'Workspace profile link copied',
    });
  }

  return (
    <aside
      aria-label="Workspace inspector"
      className="lumina-scroll hidden w-[308px] shrink-0 flex-col gap-4 overflow-y-auto border-l border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 xl:flex"
    >
      {/* Profile Card with Aurora Mesh Banner */}
      <div className="surface-machined overflow-hidden rounded-2xl">
        <div className="bg-aurora-banner relative h-24 w-full">
          <button
            type="button"
            onClick={() => navigate('settings')}
            aria-label="Edit profile settings"
            title="Edit profile settings"
            className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-lg border border-white/20 bg-black/25 text-white backdrop-blur-xs transition-colors hover:bg-black/40"
          >
            <PencilSimple className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inspector"
            title="Hide inspector"
            className="absolute top-2.5 left-2.5 flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-black/25 text-white/80 backdrop-blur-xs transition-colors hover:bg-black/40 hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-4 pb-4">
          <div className="relative z-10 -mt-8 flex items-end justify-between">
            <Avatar
              initials="FA"
              name="Muh Faiiz"
              size="lg"
              className="ring-4 ring-[var(--bg-elevated)]"
            />
          </div>

          <div className="mt-3 flex items-center gap-1.5">
            <h2 className="text-[15px] font-semibold tracking-tight text-[var(--text-primary)]">
              Muh Faiiz
            </h2>
            <SealCheck
              weight="fill"
              className="h-4 w-4 text-blue-500"
              aria-hidden="true"
            />
          </div>

          <div className="mt-1 flex items-center gap-2 text-xs">
            <span className="text-[var(--text-muted)]">@faiiz</span>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[10.5px] font-medium text-emerald-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Online
            </span>
          </div>

          <div className="mt-3.5 grid grid-cols-3 gap-1.5">
            <Button
              variant="secondary"
              size="xs"
              onClick={() => navigate('mailbox')}
              leftIcon={<ChatCircleDots className="h-3.5 w-3.5" aria-hidden="true" />}
            >
              Message
            </Button>
            <Button
              variant="secondary"
              size="xs"
              onClick={onOpenNewWorkItem}
              leftIcon={<UserPlus className="h-3.5 w-3.5" aria-hidden="true" />}
            >
              Assign
            </Button>
            <Button
              variant="secondary"
              size="xs"
              onClick={handleShareProfile}
              leftIcon={<ShareNetwork className="h-3.5 w-3.5" aria-hidden="true" />}
            >
              Share
            </Button>
          </div>
        </div>
      </div>

      {/* Joined & Timezone Stat Boxes */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="surface-machined rounded-xl p-3">
          <p className="text-[11px] text-[var(--text-muted)]">Joined</p>
          <p className="mt-1 text-[13px] font-semibold text-[var(--text-primary)]">
            Aug 20, 2026
          </p>
        </div>
        <div className="surface-machined rounded-xl p-3">
          <p className="text-[11px] text-[var(--text-muted)]">Timezone</p>
          <p className="tabular-nums mt-1 text-[13px] font-semibold text-[var(--text-primary)]">
            UTC+7 WIB
          </p>
        </div>
      </div>

      {/* Sprint Progress with Gradient + Hatched Remainder */}
      <div className="surface-machined rounded-xl p-3.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-[var(--text-secondary)]">
            Sprint 14 progress
          </span>
          <span className="tabular-nums font-semibold text-[var(--text-primary)]">
            {sprintPct}%
          </span>
        </div>
        <div className="bg-hatched relative mt-2.5 flex h-2 w-full items-center rounded-full border border-[var(--border-hairline)]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-blue-500 to-sky-400 transition-all duration-300"
            style={{ width: `${sprintPct}%` }}
          />
          <span
            style={{ left: `calc(${sprintPct}% - 5px)` }}
            className="absolute h-2.5 w-2.5 rounded-full border-2 border-[var(--bg-elevated)] bg-amber-400 shadow-xs transition-all duration-300"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Upcoming Schedule */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between px-0.5">
          <h3 className="text-[13px] font-semibold text-[var(--text-primary)]">
            Upcoming
          </h3>
          <button
            type="button"
            onClick={() => navigate('calendar')}
            className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            Calendar
          </button>
        </div>
        <ul className="space-y-2">
          {UPCOMING_EVENTS_SAMPLE.map((ev) => {
            const meta = EVENT_ICON[ev.category];
            const Icon = meta.icon;
            return (
              <li
                key={ev.id}
                className="flex items-center gap-3 rounded-xl px-2 py-1.5 transition-colors hover:bg-[var(--bg-subtle)]/50"
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${meta.tone}`}
                >
                  <Icon weight="duotone" className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[12.5px] font-medium text-[var(--text-primary)]">
                    {ev.title}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    {ev.timeLabel}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Radial Night-Sky Weekly Summary Card */}
      <div className="bg-recap-card surface-machined mt-auto rounded-2xl p-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 text-[var(--text-primary)]">
          <Sparkle weight="fill" className="h-4 w-4 text-amber-400" aria-hidden="true" />
        </div>
        <h3 className="mt-3 text-sm font-semibold text-[var(--text-primary)]">
          Your week, summarized
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
          {recapText ??
            `${completed} items closed and ${working} active today. Get a quick recap before standup.`}
        </p>
        <div className="mt-3.5 flex items-center gap-2">
          <Button
            variant="contrast"
            size="sm"
            onClick={handleGenerateRecap}
            leftIcon={<Sparkle weight="fill" className="h-3 w-3" aria-hidden="true" />}
          >
            Generate recap
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setRecapText(null)}
          >
            {recapText ? 'Reset' : 'Later'}
          </Button>
        </div>
      </div>
    </aside>
  );
}

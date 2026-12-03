import { useState, type FormEvent } from 'react';
import {
  CheckCircle,
  EnvelopeSimple,
  HardDrives,
  PaperPlaneRight,
  ShieldWarning,
  UsersThree,
} from '@phosphor-icons/react';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useWorkspaceData } from '../context/WorkspaceDataContext';

/** AdminLTE Widgets showcase with Phosphor duotone Info Boxes and Direct Chat. */
export function WidgetsPage() {
  const { workItems } = useWorkspaceData();
  const [messages, setMessages] = useState([
    {
      id: 'c1',
      sender: 'Nadia Putri',
      initials: 'NP',
      text: 'True Carbon surface tokens look super clean in both modes.',
      time: '10:12',
    },
    {
      id: 'c2',
      sender: 'You',
      initials: 'FA',
      text: 'Verified contrast ratios and Recharts tooltips across all cards.',
      time: '10:14',
      mine: true,
    },
  ]);
  const [draft, setDraft] = useState('');

  function sendChat(e: FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `c-${Date.now()}`,
        sender: 'You',
        initials: 'FA',
        text: draft.trim(),
        time: 'Just now',
        mine: true,
      },
    ]);
    setDraft('');
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
          Widgets
        </h1>
        <p className="mt-0.5 text-xs text-[var(--text-muted)]">
          Lumina metric boxes, collapsible surface cards, and direct team chat widget.
        </p>
      </div>

      {/* Info Boxes */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: 'Inbox Messages',
            value: '14',
            icon: EnvelopeSimple,
            tone: 'bg-blue-500/12 text-blue-400',
          },
          {
            label: 'Active Work Items',
            value: String(workItems.length),
            icon: CheckCircle,
            tone: 'bg-emerald-500/12 text-emerald-400',
          },
          {
            label: 'Team Members',
            value: '12',
            icon: UsersThree,
            tone: 'bg-amber-500/12 text-amber-400',
          },
          {
            label: 'Node Uptime',
            value: 'Healthy',
            icon: HardDrives,
            tone: 'bg-sky-500/12 text-sky-400',
          },
        ].map((box) => {
          const Icon = box.icon;
          return (
            <div
              key={box.label}
              className="surface-machined flex items-center gap-3.5 rounded-2xl p-4"
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${box.tone}`}
              >
                <Icon weight="duotone" className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs text-[var(--text-muted)]">
                  {box.label}
                </p>
                <p className="tabular-nums mt-0.5 text-lg font-semibold text-[var(--text-primary)]">
                  {box.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <Card
            title="Collapsible status card"
            subtitle="Supports Lumina smooth collapse behavior"
            collapsible
            surface="elevated"
          >
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              Click the chevron in the header to collapse or expand this card
              body smoothly using Motion height transitions.
            </p>
          </Card>

          <Card
            title="Dismissible alert card"
            subtitle="Supports instant card dismissal control"
            collapsible
            removable
            surface="elevated"
            headerAction={<Badge tone="warning">Notice</Badge>}
          >
            <div className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)]">
              <ShieldWarning
                weight="duotone"
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                aria-hidden="true"
              />
              <span>
                You can dismiss this card via the close button in the top-right
                corner. Reload the view to bring it back.
              </span>
            </div>
          </Card>
        </div>

        {/* Direct Chat Widget */}
        <Card
          title="Direct Chat"
          subtitle="Live interactive team channel"
          collapsible
          surface="elevated"
        >
          <div className="space-y-3">
            <div className="max-h-56 space-y-2.5 overflow-y-auto pr-1">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${msg.mine ? 'flex-row-reverse text-right' : ''}`}
                >
                  <Avatar initials={msg.initials} name={msg.sender} size="sm" />
                  <div
                    className={`max-w-[80%] rounded-xl px-3.5 py-2 text-xs ${
                      msg.mine
                        ? 'bg-[var(--cta-bg)] text-[var(--cta-fg)]'
                        : 'border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <p className="mt-1 text-[10px] opacity-65">
                      {msg.sender} · {msg.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={sendChat} className="flex items-center gap-2 pt-1">
              <label htmlFor="widget-chat-input" className="sr-only">
                Type a message
              </label>
              <input
                id="widget-chat-input"
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Type a message..."
                className="h-9 flex-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
              <Button
                type="submit"
                variant="contrast"
                size="sm"
                leftIcon={
                  <PaperPlaneRight weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />
                }
              >
                Send
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </div>
  );
}

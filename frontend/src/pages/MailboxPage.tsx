import { useState, type FormEvent } from 'react';
import { NotePencil, PaperPlaneRight, Tray } from '@phosphor-icons/react';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useToast } from '../context/ToastContext';
import { cn } from '../utils/cn';

interface MailMessage {
  id: string;
  from: string;
  initials: string;
  subject: string;
  preview: string;
  body: string;
  time: string;
  unread: boolean;
}

const INITIAL_MAILS: MailMessage[] = [
  {
    id: 'm-1',
    from: 'Raka Pratama',
    initials: 'RP',
    subject: 'Sprint 14 design token verification',
    preview: 'All True Carbon and Alabaster surface ratios passed WCAG AA.',
    body: 'Hi team, we completed the contrast audit across both True Carbon dark and Warm Alabaster light tokens. All cards, tables, and focus rings pass WCAG AA.',
    time: '09:45',
    unread: true,
  },
  {
    id: 'm-2',
    from: 'Nadia Putri',
    initials: 'NP',
    subject: 'RBAC permission matrix draft ready',
    preview: 'Please review the Admin and Editor capability boundaries.',
    body: 'The role permission matrix is now wired in the Users & RBAC view. Let us know if any module scopes need adjustments before sprint review.',
    time: 'Yesterday',
    unread: true,
  },
  {
    id: 'm-3',
    from: 'Bima Santoso',
    initials: 'BS',
    subject: 'CSV export encoding update',
    preview: 'RFC 4180 escaping added for comma-separated titles.',
    body: 'Updated csvExport.ts to properly escape quotes and newlines when exporting DataTables.',
    time: 'Nov 10',
    unread: false,
  },
];

/** AdminLTE Mailbox module supporting Inbox, Read, and Compose views. */
export function MailboxPage() {
  const { pushToast } = useToast();
  const [mails, setMails] = useState<MailMessage[]>(INITIAL_MAILS);
  const [selectedId, setSelectedId] = useState<string>('m-1');
  const [composing, setComposing] = useState(false);
  const [toField, setToField] = useState('');
  const [subjectField, setSubjectField] = useState('');
  const [bodyField, setBodyField] = useState('');

  const activeMail = mails.find((m) => m.id === selectedId) ?? mails[0];

  function selectMail(id: string) {
    setComposing(false);
    setSelectedId(id);
    setMails((prev) =>
      prev.map((m) => (m.id === id ? { ...m, unread: false } : m)),
    );
  }

  function handleSend(e: FormEvent) {
    e.preventDefault();
    if (!toField.trim() || !subjectField.trim()) return;
    pushToast({
      tone: 'success',
      title: 'Message sent',
      description: `Delivered to ${toField.trim()}.`,
    });
    setToField('');
    setSubjectField('');
    setBodyField('');
    setComposing(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
            Mailbox
          </h1>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Inbox, message reader, and compose workflow.
          </p>
        </div>
        <Button
          variant="contrast"
          size="sm"
          onClick={() => setComposing(true)}
          leftIcon={<NotePencil weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />}
        >
          Compose
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card
          title="Inbox"
          headerAction={
            <Badge tone="info">
              {mails.filter((m) => m.unread).length} unread
            </Badge>
          }
          surface="elevated"
          bodyClassName="divide-y divide-[var(--border-hairline)] p-0"
          className="lg:col-span-5"
        >
          {mails.map((mail) => (
            <button
              key={mail.id}
              type="button"
              onClick={() => selectMail(mail.id)}
              className={cn(
                'flex w-full items-start gap-3 p-4 text-left transition-colors',
                !composing && activeMail?.id === mail.id
                  ? 'bg-[var(--bg-subtle)]'
                  : 'hover:bg-[var(--bg-subtle)]/50',
              )}
            >
              <Avatar initials={mail.initials} name={mail.from} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-xs font-semibold text-[var(--text-primary)]">
                    {mail.from}
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    {mail.time}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-xs font-medium text-[var(--text-secondary)]">
                  {mail.subject}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-[var(--text-muted)]">
                  {mail.preview}
                </p>
              </div>
            </button>
          ))}
        </Card>

        <Card
          title={
            composing ? 'Compose message' : activeMail?.subject ?? 'Message'
          }
          surface="elevated"
          className="lg:col-span-7"
        >
          {composing ? (
            <form onSubmit={handleSend} className="space-y-3.5">
              <div>
                <label
                  htmlFor="mail-to"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  To
                </label>
                <input
                  id="mail-to"
                  type="email"
                  required
                  value={toField}
                  onChange={(e) => setToField(e.target.value)}
                  placeholder="recipient@company.com"
                  className="h-9 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--text-primary)]"
                />
              </div>
              <div>
                <label
                  htmlFor="mail-sub"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Subject
                </label>
                <input
                  id="mail-sub"
                  type="text"
                  required
                  value={subjectField}
                  onChange={(e) => setSubjectField(e.target.value)}
                  placeholder="Subject line..."
                  className="h-9 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--text-primary)]"
                />
              </div>
              <div>
                <label
                  htmlFor="mail-body"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="mail-body"
                  rows={5}
                  value={bodyField}
                  onChange={(e) => setBodyField(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs text-[var(--text-primary)]"
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setComposing(false)}
                >
                  Discard
                </Button>
                <Button
                  type="submit"
                  variant="contrast"
                  size="sm"
                  leftIcon={
                    <PaperPlaneRight weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />
                  }
                >
                  Send message
                </Button>
              </div>
            </form>
          ) : activeMail ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                <div className="flex items-center gap-2.5">
                  <Avatar
                    initials={activeMail.initials}
                    name={activeMail.from}
                    size="md"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[var(--text-primary)]">
                      {activeMail.from}
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      Received {activeMail.time}
                    </p>
                  </div>
                </div>
                <Tray className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
              </div>

              <p className="text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                {activeMail.body}
              </p>
            </div>
          ) : null}
        </Card>
      </div>
    </div>
  );
}

import { useState } from 'react';
import {
  Copy,
  Desktop,
  Key,
  Laptop,
  Plus,
  ShieldCheck,
  Trash,
  UsersThree,
  WebhooksLogo,
} from '@phosphor-icons/react';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { SegmentedTabs } from '../components/ui/SegmentedTabs';
import { useToast } from '../context/ToastContext';

interface PermissionRow {
  module: string;
  owner: boolean;
  admin: boolean;
  editor: boolean;
  viewer: boolean;
}

const INITIAL_PERMISSIONS: PermissionRow[] = [
  { module: 'Workspace & Analytics', owner: true, admin: true, editor: true, viewer: true },
  { module: 'Kanban & Work Items', owner: true, admin: true, editor: true, viewer: false },
  { module: 'Forms, Tables & Exports', owner: true, admin: true, editor: true, viewer: true },
  { module: 'RBAC & Role Policies', owner: true, admin: true, editor: false, viewer: false },
  { module: 'API Keys & Webhooks', owner: true, admin: true, editor: false, viewer: false },
  { module: 'Billing & Organization', owner: true, admin: false, editor: false, viewer: false },
];

interface ApiToken {
  id: string;
  name: string;
  prefix: string;
  scope: string;
  lastUsed: string;
}

const INITIAL_TOKENS: ApiToken[] = [
  { id: 'tk-1', name: 'Production CI Runner', prefix: 'lum_live_98a4...f21c', scope: 'read:metrics, write:items', lastUsed: '2 mins ago' },
  { id: 'tk-2', name: 'Analytics Export Cron', prefix: 'lum_live_41e0...89b2', scope: 'read:tables', lastUsed: '4 hours ago' },
];

/** Enterprise RBAC Users, Permission Matrix, API Tokens, and Audit Trail. */
export function RbacPage() {
  const { pushToast } = useToast();
  const [matrix, setMatrix] = useState<PermissionRow[]>(INITIAL_PERMISSIONS);
  const [tokens, setTokens] = useState<ApiToken[]>(INITIAL_TOKENS);

  function toggleCell(
    idx: number,
    role: 'owner' | 'admin' | 'editor' | 'viewer',
  ) {
    if (role === 'owner') {
      pushToast({ tone: 'warning', title: 'Owner retains full root access' });
      return;
    }
    setMatrix((prev) =>
      prev.map((row, i) =>
        i === idx ? { ...row, [role]: !row[role] } : row,
      ),
    );
    pushToast({ tone: 'info', title: 'Permission matrix updated' });
  }

  function createToken() {
    const suffix = Math.random().toString(36).slice(2, 6);
    const next: ApiToken = {
      id: `tk-${Date.now()}`,
      name: `Service Key ${tokens.length + 1}`,
      prefix: `lum_live_${suffix}...c90d`,
      scope: 'read:workspace',
      lastUsed: 'Never used',
    };
    setTokens((prev) => [next, ...prev]);
    pushToast({
      tone: 'success',
      title: 'API token generated',
      description: `${next.prefix} provisioned.`,
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
            Users, RBAC &amp; Access Tokens
          </h1>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Granular role capability matrix, operator directory, and scoped API credentials.
          </p>
        </div>

        <Button
          variant="contrast"
          size="sm"
          onClick={createToken}
          leftIcon={<Plus weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />}
        >
          Generate API key
        </Button>
      </div>

      {/* 4 RBAC KPI Cards */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Active Operators', value: '12', sub: '4 online now', icon: UsersThree, color: 'text-blue-400 bg-blue-500/12' },
          { label: 'Defined Roles', value: '4 Tiers', sub: 'Owner · Admin · Editor · Viewer', icon: ShieldCheck, color: 'text-emerald-400 bg-emerald-500/12' },
          { label: 'MFA Compliance', value: '100%', sub: 'Hardware & TOTP enforced', icon: Key, color: 'text-amber-400 bg-amber-500/12' },
          { label: 'API Tokens', value: String(tokens.length), sub: 'Scoped bearer keys', icon: WebhooksLogo, color: 'text-sky-400 bg-sky-500/12' },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="surface-machined flex items-center gap-3.5 rounded-2xl p-4"
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${kpi.color}`}
              >
                <Icon weight="duotone" className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs text-[var(--text-muted)]">{kpi.label}</p>
                <p className="tabular-nums mt-0.5 text-lg font-semibold text-[var(--text-primary)]">
                  {kpi.value}
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">{kpi.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card
          title="Role Permission Matrix"
          subtitle="Click checkboxes to adjust module capabilities per role"
          surface="elevated"
          className="lg:col-span-8"
        >
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] text-[var(--text-secondary)]">
                  <th className="py-2.5 pr-4 font-semibold">Module</th>
                  <th className="px-3 py-2.5 text-center font-semibold">
                    Owner
                  </th>
                  <th className="px-3 py-2.5 text-center font-semibold">
                    Admin
                  </th>
                  <th className="px-3 py-2.5 text-center font-semibold">
                    Editor
                  </th>
                  <th className="px-3 py-2.5 text-center font-semibold">
                    Viewer
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {matrix.map((row, idx) => (
                  <tr key={row.module}>
                    <td className="py-3 pr-4 font-medium text-[var(--text-primary)]">
                      {row.module}
                    </td>
                    {(['owner', 'admin', 'editor', 'viewer'] as const).map(
                      (role) => (
                        <td key={role} className="px-3 py-3 text-center">
                          <input
                            type="checkbox"
                            aria-label={`${row.module} ${role} permission`}
                            checked={row[role]}
                            onChange={() => toggleCell(idx, role)}
                            className="h-4 w-4 accent-blue-500"
                          />
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card
          title="Operators Directory"
          subtitle="Active workspace seats"
          surface="elevated"
          className="lg:col-span-4"
        >
          <ul className="space-y-3 text-xs">
            {[
              { name: 'Muh Faiiz', initials: 'FA', role: 'Owner', status: 'Online' },
              { name: 'Raka Pratama', initials: 'RP', role: 'Admin', status: 'Online' },
              { name: 'Nadia Putri', initials: 'NP', role: 'Editor', status: 'Away' },
              { name: 'Bima Santoso', initials: 'BS', role: 'Editor', status: 'Online' },
              { name: 'Siti Rahma', initials: 'SR', role: 'Viewer', status: 'Online' },
            ].map((u) => (
              <li
                key={u.name}
                className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <Avatar initials={u.initials} name={u.name} size="sm" />
                  <div>
                    <p className="font-semibold text-[var(--text-primary)]">
                      {u.name}
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      {u.role}
                    </p>
                  </div>
                </div>
                <Badge tone={u.status === 'Online' ? 'success' : 'neutral'} withDot>
                  {u.status}
                </Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* API Keys Table */}
      <Card
        title="Scoped API Keys"
        subtitle="Personal and CI bearer tokens with instant revocation"
        surface="elevated"
      >
        <div className="divide-y divide-[var(--border-hairline)] text-xs">
          {tokens.map((tk) => (
            <div
              key={tk.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
            >
              <div>
                <p className="font-semibold text-[var(--text-primary)]">
                  {tk.name}
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                  Scopes: <code>{tk.scope}</code> · Last used: {tk.lastUsed}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono-code rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)]">
                  {tk.prefix}
                </span>
                <Button
                  variant="outline"
                  size="xs"
                  onClick={() => {
                    if (navigator.clipboard?.writeText) {
                      navigator.clipboard.writeText(tk.prefix).catch(() => {});
                    }
                    pushToast({ tone: 'info', title: 'Copied token prefix' });
                  }}
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
                <Button
                  variant="outline"
                  size="xs"
                  onClick={() => {
                    setTokens((prev) => prev.filter((item) => item.id !== tk.id));
                    pushToast({ tone: 'warning', title: `Revoked ${tk.name}` });
                  }}
                >
                  <Trash className="h-3.5 w-3.5 text-rose-500" aria-hidden="true" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

type SettingsTab = 'general' | 'security' | 'webhooks';

/** Enterprise System Settings with General, Security Sessions, and Webhooks tabs. */
export function SettingsPage() {
  const { pushToast } = useToast();
  const [tab, setTab] = useState<SettingsTab>('general');
  const [appName, setAppName] = useState('Lumina Workspace');
  const [timezone, setTimezone] = useState('Asia/Jakarta (UTC+7)');
  const [twoFactor, setTwoFactor] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [webhookUrl, setWebhookUrl] = useState(
    'https://hooks.company.internal/lumina/events',
  );
  const [sessions, setSessions] = useState([
    { id: 's1', device: 'macOS Safari · MacBook Pro', location: 'Jakarta, ID · Current session', current: true },
    { id: 's2', device: 'Chromium Headless · CI Agent', location: 'Singapore, SG · Active 18m ago', current: false },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
            System Settings
          </h1>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Workspace identity, active device sessions, 2FA policies, and outbound webhooks.
          </p>
        </div>

        <SegmentedTabs
          ariaLabel="Settings categories"
          value={tab}
          onChange={setTab}
          options={[
            { id: 'general', label: 'General' },
            { id: 'security', label: 'Security & Sessions' },
            { id: 'webhooks', label: 'Webhooks' },
          ]}
        />
      </div>

      {tab === 'general' && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card
            title="Workspace Identity"
            subtitle="Displayed across navigation headers and CSV exports"
            surface="elevated"
          >
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="set-app-name"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Application title
                </label>
                <input
                  id="set-app-name"
                  type="text"
                  value={appName}
                  onChange={(e) => setAppName(e.target.value)}
                  className="h-9 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--text-primary)]"
                />
              </div>

              <div>
                <label
                  htmlFor="set-tz"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Default operational timezone
                </label>
                <select
                  id="set-tz"
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="h-9 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--text-primary)]"
                >
                  <option value="Asia/Jakarta (UTC+7)">Asia/Jakarta (UTC+7)</option>
                  <option value="Asia/Singapore (UTC+8)">Asia/Singapore (UTC+8)</option>
                  <option value="UTC (Coordinated Universal Time)">UTC</option>
                </select>
              </div>

              <Button
                variant="contrast"
                size="sm"
                onClick={() =>
                  pushToast({
                    tone: 'success',
                    title: 'Settings saved',
                    description: `${appName} (${timezone})`,
                  })
                }
              >
                Save preferences
              </Button>
            </div>
          </Card>

          <Card
            title="Notification Channels"
            subtitle="Configure operator digest delivery"
            surface="elevated"
          >
            <div className="space-y-3 text-xs">
              <label className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
                <div>
                  <p className="font-medium text-[var(--text-primary)]">
                    Daily sprint standup digest
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                    Dispatched every weekday at 08:30 WIB
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={emailAlerts}
                  onChange={() => setEmailAlerts((v) => !v)}
                  className="h-4 w-4 accent-blue-500"
                />
              </label>

              <label className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
                <div>
                  <p className="font-medium text-[var(--text-primary)]">
                    Enforce Two-Factor Authentication (2FA)
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                    Require passkey or TOTP on all operator seats
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={twoFactor}
                  onChange={() => setTwoFactor((v) => !v)}
                  className="h-4 w-4 accent-blue-500"
                />
              </label>
            </div>
          </Card>
        </div>
      )}

      {tab === 'security' && (
        <Card
          title="Active Operator Sessions"
          subtitle="Inspect authenticated devices and revoke stale tokens"
          surface="elevated"
        >
          <div className="space-y-3 text-xs">
            {sessions.map((s) => (
              <div
                key={s.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5"
              >
                <div className="flex items-center gap-3">
                  {s.current ? (
                    <Laptop weight="duotone" className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Desktop weight="duotone" className="h-5 w-5 text-blue-400" aria-hidden="true" />
                  )}
                  <div>
                    <p className="font-semibold text-[var(--text-primary)]">
                      {s.device}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                      {s.location}
                    </p>
                  </div>
                </div>
                {s.current ? (
                  <Badge tone="success" withDot>
                    Current
                  </Badge>
                ) : (
                  <Button
                    variant="outline"
                    size="xs"
                    onClick={() => {
                      setSessions((prev) => prev.filter((x) => x.id !== s.id));
                      pushToast({ tone: 'info', title: 'Session revoked' });
                    }}
                  >
                    Revoke
                  </Button>
                )}
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === 'webhooks' && (
        <Card
          title="Outbound Event Webhook"
          subtitle="Receive signed JSON payloads when work items change status"
          surface="elevated"
        >
          <div className="space-y-3.5 text-xs">
            <div>
              <label
                htmlFor="wh-url"
                className="mb-1.5 block font-medium text-[var(--text-secondary)]"
              >
                Endpoint URL
              </label>
              <input
                id="wh-url"
                type="url"
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                className="font-mono-code h-9 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--text-primary)]"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant="contrast"
                size="sm"
                onClick={() =>
                  pushToast({
                    tone: 'success',
                    title: 'Webhook test delivered (HTTP 200)',
                    description: webhookUrl,
                  })
                }
              >
                Send test ping
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

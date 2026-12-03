import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  CheckCircle,
  Copy,
  EnvelopeSimple,
  Eye,
  EyeSlash,
  Fingerprint,
  GithubLogo,
  Key,
  Lock,
  LockKey,
  ShieldCheck,
  Sparkle,
  WarningOctagon,
} from '@phosphor-icons/react';
import { LuminaLogo } from '../components/layout/LuminaLogo';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { SegmentedTabs } from '../components/ui/SegmentedTabs';
import { useNavigation } from '../context/NavigationContext';
import { useToast } from '../context/ToastContext';

type ExtraViewMode =
  | 'login'
  | 'register'
  | 'forgot'
  | 'lockscreen'
  | '404'
  | '500'
  | 'blank';

/** Enterprise Split-View Auth, Passcode Lockscreen, and Diagnostic Error templates. */
export function ExtrasPage() {
  const { navigate } = useNavigation();
  const { pushToast } = useToast();

  const [mode, setMode] = useState<ExtraViewMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  function handleAuthSubmit(e: FormEvent, label: string) {
    e.preventDefault();
    pushToast({
      tone: 'success',
      title: `${label} verified`,
      description: 'Authentication flow completed cleanly.',
    });
  }

  function copyTraceId(trace: string) {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(trace).catch(() => {});
    }
    pushToast({ tone: 'info', title: `Copied trace ${trace}` });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
            Auth, Lockscreen &amp; Diagnostic Templates
          </h1>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Production-ready split authentication flows, session lock, and error recovery views.
          </p>
        </div>

        <SegmentedTabs
          ariaLabel="Switch template preview"
          value={mode}
          onChange={setMode}
          options={[
            { id: 'login', label: 'Sign in' },
            { id: 'register', label: 'Register' },
            { id: 'forgot', label: 'Reset' },
            { id: 'lockscreen', label: 'Lockscreen' },
            { id: '404', label: '404' },
            { id: '500', label: '500' },
            { id: 'blank', label: 'Starter' },
          ]}
        />
      </div>

      {/* Double-bezel outer frame */}
      <div className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/35 p-1.5 sm:p-2">
        {(mode === 'login' || mode === 'register' || mode === 'forgot') && (
          <div className="surface-machined grid overflow-hidden rounded-[20px] lg:grid-cols-12">
            {/* Left Form Pane */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center gap-3">
                  <LuminaLogo size={36} />
                  <div>
                    <span className="block text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                      Lumina
                    </span>
                    <span className="block text-[11px] text-[var(--text-muted)]">
                      Enterprise Workspace v5.0
                    </span>
                  </div>
                </div>

                <h2 className="mt-6 text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {mode === 'login'
                    ? 'Sign in to Lumina'
                    : mode === 'register'
                      ? 'Create operator account'
                      : 'Reset your password'}
                </h2>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {mode === 'login'
                    ? 'Authenticate via SSO or enter your workspace credentials.'
                    : mode === 'register'
                      ? 'Provision a new team seat inside your organization.'
                      : 'We will send a one-time recovery token to your work email.'}
                </p>

                {mode !== 'forgot' && (
                  <>
                    <div className="mt-5 grid grid-cols-2 gap-2.5">
                      <Button
                        variant="secondary"
                        size="md"
                        onClick={() =>
                          pushToast({
                            tone: 'info',
                            title: 'GitHub OAuth redirect simulated',
                          })
                        }
                        leftIcon={<GithubLogo weight="fill" className="h-4 w-4" aria-hidden="true" />}
                      >
                        GitHub
                      </Button>
                      <Button
                        variant="secondary"
                        size="md"
                        onClick={() =>
                          pushToast({
                            tone: 'info',
                            title: 'SAML / Passkey challenge simulated',
                          })
                        }
                        leftIcon={<Fingerprint className="h-4 w-4" aria-hidden="true" />}
                      >
                        Passkey
                      </Button>
                    </div>

                    <div className="my-5 flex items-center gap-3 text-[11px] text-[var(--text-muted)]">
                      <span className="h-px flex-1 bg-[var(--border-hairline)]" />
                      <span>or continue with email</span>
                      <span className="h-px flex-1 bg-[var(--border-hairline)]" />
                    </div>
                  </>
                )}

                <form
                  onSubmit={(e) =>
                    handleAuthSubmit(
                      e,
                      mode === 'login'
                        ? 'Sign in'
                        : mode === 'register'
                          ? 'Account registration'
                          : 'Recovery link',
                    )
                  }
                  className="mt-4 space-y-3.5"
                >
                  {mode === 'register' && (
                    <div>
                      <label
                        htmlFor="ex-name"
                        className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                      >
                        Full name
                      </label>
                      <input
                        id="ex-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your Name"
                        className="h-10 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="ex-email"
                      className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Work email
                    </label>
                    <div className="relative">
                      <EnvelopeSimple
                        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                        aria-hidden="true"
                      />
                      <input
                        id="ex-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="email@example.com"
                        className="h-10 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] pr-3.5 pl-9 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                      />
                    </div>
                  </div>

                  {mode !== 'forgot' && (
                    <div>
                      <div className="mb-1.5 flex items-center justify-between">
                        <label
                          htmlFor="ex-pass"
                          className="text-xs font-medium text-[var(--text-secondary)]"
                        >
                          Password
                        </label>
                        {mode === 'login' && (
                          <button
                            type="button"
                            onClick={() => setMode('forgot')}
                            className="text-[11px] font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                          >
                            Forgot password?
                          </button>
                        )}
                      </div>
                      <div className="relative">
                        <LockKey
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                          aria-hidden="true"
                        />
                        <input
                          id="ex-pass"
                          type={showPassword ? 'text' : 'password'}
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Enter password"
                          className="h-10 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] pr-10 pl-9 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        >
                          {showPassword ? (
                            <EyeSlash className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <Eye className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {mode === 'login' && (
                    <label className="flex items-center gap-2 pt-0.5 text-xs text-[var(--text-secondary)]">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={() => setRememberMe((v) => !v)}
                        className="h-3.5 w-3.5 rounded accent-blue-500"
                      />
                      <span>Keep session active for 30 days</span>
                    </label>
                  )}

                  <Button
                    type="submit"
                    variant="contrast"
                    size="lg"
                    className="mt-2 w-full"
                  >
                    {mode === 'login'
                      ? 'Sign in'
                      : mode === 'register'
                        ? 'Create account'
                        : 'Send recovery link'}
                  </Button>
                </form>
              </div>

              <p className="mt-6 text-xs text-[var(--text-muted)]">
                {mode === 'login' ? (
                  <>
                    Need an operator seat?{' '}
                    <button
                      type="button"
                      onClick={() => setMode('register')}
                      className="font-medium text-[var(--text-primary)] hover:underline"
                    >
                      Register account
                    </button>
                  </>
                ) : (
                  <>
                    Already provisioned?{' '}
                    <button
                      type="button"
                      onClick={() => setMode('login')}
                      className="font-medium text-[var(--text-primary)] hover:underline"
                    >
                      Back to sign in
                    </button>
                  </>
                )}
              </p>
            </div>

            {/* Right Architectural Showcase Pane */}
            <div className="bg-aurora-banner relative hidden flex-col justify-between border-l border-[var(--border-hairline)] p-8 lg:col-span-7 lg:flex">
              <div className="flex items-center justify-between">
                <Badge tone="success" withDot className="bg-black/30 text-emerald-300 border-white/15">
                  All systems operational
                </Badge>
                <span className="font-mono-code text-[11px] text-white/75">
                  TLS 1.3 · RBAC Enforced
                </span>
              </div>

              <div className="my-8 space-y-4 rounded-2xl border border-white/12 bg-zinc-950/75 p-5 text-zinc-100 shadow-2xl backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    <ShieldCheck weight="duotone" className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    <span>Zero-Trust Workspace Gate</span>
                  </div>
                  <span className="font-mono-code rounded bg-white/10 px-2 py-0.5 text-[10px] text-zinc-300">
                    Sprint 14
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="text-[11px] text-zinc-400">Session Policy</p>
                    <p className="mt-1 font-semibold text-white">Hardware MFA</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="text-[11px] text-zinc-400">Audit Trail</p>
                    <p className="mt-1 font-semibold text-white">Immutable CSV</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="text-[11px] text-zinc-400">Edge Region</p>
                    <p className="mt-1 font-semibold text-white">AP-Southeast</p>
                  </div>
                </div>

                <div className="space-y-1.5 pt-1 text-xs">
                  <div className="flex justify-between text-zinc-300">
                    <span>Sprint capacity utilization</span>
                    <span className="tabular-nums font-semibold text-white">80%</span>
                  </div>
                  <div className="flex h-2 w-full gap-1 rounded-full bg-white/10 p-0.5">
                    <div className="h-full w-1/2 rounded-full bg-blue-500" />
                    <div className="h-full w-[30%] rounded-full bg-amber-500" />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-white/75">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle weight="fill" className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  Role permissions scoped per module
                </span>
                <span>Lumina v5.0</span>
              </div>
            </div>
          </div>
        )}

        {mode === 'lockscreen' && (
          <div className="surface-machined flex min-h-[420px] flex-col items-center justify-center rounded-[20px] p-8 text-center">
            <div className="w-full max-w-sm rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-xl">
              <Avatar initials="FA" name="Muh Faiiz" size="lg" className="mx-auto" />
              <h2 className="mt-3 text-base font-semibold text-[var(--text-primary)]">
                Muh Faiiz
              </h2>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                Workspace locked after 15 minutes of idle time
              </p>

              <form
                onSubmit={(e) => handleAuthSubmit(e, 'Session unlock')}
                className="mt-5 flex gap-2"
              >
                <label htmlFor="lock-pass" className="sr-only">
                  Passcode
                </label>
                <div className="relative flex-1">
                  <Key
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                    aria-hidden="true"
                  />
                  <input
                    id="lock-pass"
                    type="password"
                    required
                    placeholder="Enter passcode"
                    className="h-10 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] pr-3 pl-9 text-xs text-[var(--text-primary)]"
                  />
                </div>
                <Button
                  type="submit"
                  variant="contrast"
                  size="lg"
                  aria-label="Unlock session"
                >
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  Unlock
                </Button>
              </form>

              <button
                type="button"
                onClick={() => setMode('login')}
                className="mt-4 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                Switch operator account
              </button>
            </div>
          </div>
        )}

        {(mode === '404' || mode === '500') && (
          <div className="surface-machined bg-micro-grid relative flex min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-[20px] p-8 text-center">
            <span
              aria-hidden="true"
              className="font-mono-code pointer-events-none select-none text-[110px] leading-none font-bold tracking-tighter text-[var(--text-primary)]/[0.06] sm:text-[150px]"
            >
              {mode}
            </span>

            <div className="-mt-8 max-w-md space-y-3">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                <WarningOctagon
                  weight="duotone"
                  className={`h-6 w-6 ${mode === '404' ? 'text-amber-500' : 'text-rose-500'}`}
                  aria-hidden="true"
                />
              </div>

              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                {mode === '404'
                  ? 'Requested route does not exist'
                  : 'Upstream service returned HTTP 500'}
              </h2>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {mode === '404'
                  ? 'The module URL may have been moved or your role lacks visibility into this namespace.'
                  : 'An unexpected exception occurred while resolving the workspace query. No local changes were lost.'}
              </p>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => copyTraceId(`LUM-${mode}-94A2F`)}
                  className="font-mono-code inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <span>Trace: LUM-{mode}-94A2F</span>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 pt-3">
                <Button
                  variant="contrast"
                  size="md"
                  leftIcon={<ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />}
                  onClick={() => navigate('dashboard-v1')}
                >
                  Return to Workspace
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => navigate('docs')}
                >
                  View Documentation
                </Button>
              </div>
            </div>
          </div>
        )}

        {mode === 'blank' && (
          <div className="surface-machined bg-hatched flex min-h-[380px] flex-col items-center justify-center rounded-[20px] p-8 text-center">
            <div className="max-w-md rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
              <Sparkle
                weight="duotone"
                className="mx-auto h-7 w-7 text-blue-400"
                aria-hidden="true"
              />
              <h2 className="mt-3 text-sm font-semibold text-[var(--text-primary)]">
                Clean Module Starter Canvas
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                Drop domain components here and register the route inside{' '}
                <code className="font-mono-code text-[var(--text-primary)]">
                  navigation.config.ts
                </code>{' '}
                to extend Lumina without modifying core shell logic.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

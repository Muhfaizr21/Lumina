import { useState, type FormEvent } from 'react';
import { Check, Plus, X } from '@phosphor-icons/react';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useToast } from '../context/ToastContext';
import { cn } from '../utils/cn';

/** AdminLTE Forms suite with Phosphor icons, live validation, tag builder, and wizard. */
export function FormsPage() {
  const { pushToast } = useToast();

  const [orgName, setOrgName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [tags, setTags] = useState<string[]>([
    'rbac',
    'tailwind-v4',
    'react-19',
  ]);
  const [tagDraft, setTagDraft] = useState('');
  const [autoSync, setAutoSync] = useState(true);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [wizardProject, setWizardProject] = useState('Lumina Core');
  const [wizardRegion, setWizardRegion] = useState('ap-southeast-1');

  function handleValidateSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (orgName.trim().length < 2) {
      nextErrors.orgName = 'Workspace name must be at least 2 characters.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminEmail.trim())) {
      nextErrors.adminEmail =
        'Enter a valid email address (e.g., team@company.com).';
    }
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      pushToast({
        tone: 'success',
        title: 'Form validated and saved',
        description: `Workspace "${orgName}" configured.`,
      });
    }
  }

  function addTag() {
    const clean = tagDraft.trim().toLowerCase();
    if (!clean || tags.includes(clean)) return;
    setTags((prev) => [...prev, clean]);
    setTagDraft('');
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
          Forms &amp; Multi-Step Wizard
        </h1>
        <p className="mt-0.5 text-xs text-[var(--text-muted)]">
          Accessible labeled inputs, live field validation, tag builder, and stepper wizard.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card
          title="General & Validated Form"
          subtitle="Explicit field labels and inline validation"
          surface="elevated"
        >
          <form onSubmit={handleValidateSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="f-org"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Workspace name
              </label>
              <input
                id="f-org"
                type="text"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                placeholder="Your workspace name"
                className={cn(
                  'h-10 w-full rounded-xl border bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]',
                  errors.orgName
                    ? 'border-rose-500'
                    : 'border-[var(--border-hairline)]',
                )}
              />
              {errors.orgName && (
                <p className="mt-1 text-xs text-rose-500">{errors.orgName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="f-email"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Contact email
              </label>
              <input
                id="f-email"
                type="email"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder="email@example.com"
                className={cn(
                  'h-10 w-full rounded-xl border bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]',
                  errors.adminEmail
                    ? 'border-rose-500'
                    : 'border-[var(--border-hairline)]',
                )}
              />
              {errors.adminEmail && (
                <p className="mt-1 text-xs text-rose-500">
                  {errors.adminEmail}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="f-notes"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Description
              </label>
              <textarea
                id="f-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Drop your configuration notes here..."
                className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            </div>

            <Button type="submit" variant="contrast">
              Validate &amp; Submit
            </Button>
          </form>
        </Card>

        <div className="space-y-4">
          <Card
            title="Advanced Controls"
            subtitle="Interactive tags and switch toggle"
            surface="elevated"
          >
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="tag-input"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Module tags
                </label>
                <div className="flex gap-2">
                  <input
                    id="tag-input"
                    type="text"
                    value={tagDraft}
                    onChange={(e) => setTagDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addTag();
                      }
                    }}
                    placeholder="Add tag..."
                    className="h-9 flex-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  />
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={addTag}
                    leftIcon={<Plus className="h-3.5 w-3.5" aria-hidden="true" />}
                  >
                    Add
                  </Button>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {tags.map((tag) => (
                    <Badge key={tag} tone="info" className="gap-1">
                      <span>{tag}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setTags((prev) => prev.filter((t) => t !== tag))
                        }
                        aria-label={`Remove tag ${tag}`}
                        className="rounded hover:text-rose-500"
                      >
                        <X className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5">
                <div>
                  <p className="text-xs font-medium text-[var(--text-primary)]">
                    Auto-sync schema changes
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Persist draft inputs locally between steps
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={autoSync}
                  aria-label="Toggle auto-sync schema changes"
                  onClick={() => setAutoSync((prev) => !prev)}
                  className={cn(
                    'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors',
                    autoSync ? 'bg-blue-500' : 'bg-[var(--border-strong)]',
                  )}
                >
                  <span
                    className={cn(
                      'inline-block h-4 w-4 rounded-full bg-white transition-transform',
                      autoSync ? 'translate-x-6' : 'translate-x-1',
                    )}
                  />
                </button>
              </div>
            </div>
          </Card>

          <Card
            title="Multi-Step Form Wizard"
            subtitle={`Step ${step} of 3`}
            surface="elevated"
          >
            <div className="mb-4 flex items-center gap-2">
              {([1, 2, 3] as const).map((s) => (
                <div
                  key={s}
                  className={cn(
                    'flex flex-1 items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs font-medium',
                    step === s
                      ? 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                      : step > s
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-500'
                        : 'border-[var(--border-hairline)] text-[var(--text-muted)]',
                  )}
                >
                  {step > s ? (
                    <Check weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <span>{s}.</span>
                  )}
                  <span>
                    {s === 1 ? 'Project' : s === 2 ? 'Region' : 'Confirm'}
                  </span>
                </div>
              ))}
            </div>

            {step === 1 && (
              <div>
                <label
                  htmlFor="wiz-proj"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Target module
                </label>
                <input
                  id="wiz-proj"
                  type="text"
                  value={wizardProject}
                  onChange={(e) => setWizardProject(e.target.value)}
                  className="h-9 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--text-primary)]"
                />
              </div>
            )}

            {step === 2 && (
              <div>
                <label
                  htmlFor="wiz-region"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Deployment region
                </label>
                <select
                  id="wiz-region"
                  value={wizardRegion}
                  onChange={(e) => setWizardRegion(e.target.value)}
                  className="h-9 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--text-primary)]"
                >
                  <option value="ap-southeast-1">
                    ap-southeast-1 (Singapore)
                  </option>
                  <option value="ap-southeast-3">
                    ap-southeast-3 (Jakarta)
                  </option>
                  <option value="us-east-1">us-east-1 (Virginia)</option>
                </select>
              </div>
            )}

            {step === 3 && (
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-xs">
                <p className="font-semibold text-[var(--text-primary)]">
                  Ready to provision
                </p>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Module: {wizardProject} · Region: {wizardRegion}
                </p>
              </div>
            )}

            <div className="mt-4 flex justify-between">
              <Button
                variant="outline"
                size="sm"
                disabled={step === 1}
                onClick={() =>
                  setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : s))
                }
              >
                Back
              </Button>
              {step < 3 ? (
                <Button
                  variant="contrast"
                  size="sm"
                  onClick={() => setStep((s) => ((s + 1) as 1 | 2 | 3))}
                >
                  Continue
                </Button>
              ) : (
                <Button
                  variant="contrast"
                  size="sm"
                  onClick={() => {
                    pushToast({
                      tone: 'success',
                      title: 'Wizard completed',
                      description: `${wizardProject} queued for ${wizardRegion}.`,
                    });
                    setStep(1);
                  }}
                >
                  Finish
                </Button>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

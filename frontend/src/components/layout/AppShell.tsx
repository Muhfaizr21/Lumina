import { useState, type FormEvent, type ReactNode } from 'react';
import { useLayout } from '../../context/LayoutContext';
import { useNavigation } from '../../context/NavigationContext';
import { useToast } from '../../context/ToastContext';
import { useWorkspaceData } from '../../context/WorkspaceDataContext';
import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';
import { ErrorBoundary } from '../ui/ErrorBoundary';
import { Modal } from '../ui/Modal';
import { WorkItemDrawer } from '../ui/WorkItemDrawer';
import { CommandPalette } from './CommandPalette';
import { CreateWorkItemModal } from './CreateWorkItemModal';
import { Footer } from './Footer';
import { IconRail } from './IconRail';
import { InspectorPanel } from './InspectorPanel';
import { Sidebar } from './Sidebar';
import { TopNavbar } from './TopNavbar';

interface AppShellProps {
  children: ReactNode;
}

/** Three-pane workspace shell with smart contextual inspector docking. */
export function AppShell({ children }: AppShellProps) {
  const { config, toggleInspector } = useLayout();
  const { activeRoute } = useNavigation();
  const { pushToast } = useToast();
  const { selectedWorkItem, closeWorkItem } = useWorkspaceData();

  const [newWorkItemOpen, setNewWorkItemOpen] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Editor');
  const [pinnedOnSecondary, setPinnedOnSecondary] = useState(false);

  const isPrimaryWorkspace = activeRoute === 'dashboard-v1';
  const inspectorVisible = isPrimaryWorkspace
    ? config.inspectorOpen
    : pinnedOnSecondary;

  function handleToggleInspector() {
    if (isPrimaryWorkspace) {
      toggleInspector();
    } else {
      setPinnedOnSecondary((v) => !v);
    }
  }

  function handleInviteSubmit(e: FormEvent) {
    e.preventDefault();
    if (!inviteEmail.includes('@')) return;
    pushToast({
      tone: 'success',
      title: 'Invitation queued',
      description: `Sent ${inviteRole} invite to ${inviteEmail}.`,
    });
    setInviteEmail('');
    setInviteOpen(false);
  }

  return (
    <div
      className={cn(
        'min-h-dvh bg-[var(--bg-canvas)] text-[var(--text-primary)]',
        config.preset === 'boxed' &&
          'mx-auto max-w-[1440px] border-x border-[var(--border-hairline)]',
      )}
    >
      <div className="flex min-h-dvh">
        <IconRail />
        <Sidebar onOpenNewWorkItem={() => setNewWorkItemOpen(true)} />

        <div className="flex min-w-0 flex-1 flex-col">
          <TopNavbar
            onOpenInviteModal={() => setInviteOpen(true)}
            inspectorVisible={inspectorVisible}
            onToggleInspector={handleToggleInspector}
          />

          <div className="flex min-w-0 flex-1">
            <main className="min-w-0 flex-1 px-4 py-5 sm:px-6 lg:px-7">
              <div className="mx-auto max-w-[1380px]">
                <ErrorBoundary>{children}</ErrorBoundary>
              </div>
            </main>

            <InspectorPanel
              visible={inspectorVisible}
              onClose={handleToggleInspector}
              onOpenNewWorkItem={() => setNewWorkItemOpen(true)}
            />
          </div>

          <Footer />
        </div>
      </div>

      <CommandPalette />
      <CreateWorkItemModal
        open={newWorkItemOpen}
        onClose={() => setNewWorkItemOpen(false)}
      />
      <WorkItemDrawer item={selectedWorkItem} onClose={closeWorkItem} />

      <Modal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Invite teammate"
        description="Assign a workspace role and send an onboarding link."
        size="sm"
      >
        <form onSubmit={handleInviteSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="invite-email"
              className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
            >
              Work email
            </label>
            <input
              id="invite-email"
              type="email"
              required
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="teammate@company.com"
              className="h-10 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
          </div>

          <div>
            <label
              htmlFor="invite-role"
              className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
            >
              Role
            </label>
            <select
              id="invite-role"
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value)}
              className="h-10 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)]"
            >
              <option value="Viewer">Viewer</option>
              <option value="Editor">Editor</option>
              <option value="Maintainer">Maintainer</option>
              <option value="Admin">Admin</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setInviteOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="contrast">
              Send invite
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

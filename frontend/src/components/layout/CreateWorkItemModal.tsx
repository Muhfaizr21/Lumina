import { useState, type FormEvent } from 'react';
import { useToast } from '../../context/ToastContext';
import { useWorkspaceData } from '../../context/WorkspaceDataContext';
import type { WorkItemPriority, WorkItemStatus } from '../../types/workspace';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

interface CreateWorkItemModalProps {
  open: boolean;
  onClose: () => void;
}

/** Modal form for adding live work items into the workspace store. */
export function CreateWorkItemModal({
  open,
  onClose,
}: CreateWorkItemModalProps) {
  const { addWorkItem } = useWorkspaceData();
  const { pushToast } = useToast();

  const [title, setTitle] = useState('');
  const [project, setProject] = useState('Lumina Core');
  const [priority, setPriority] = useState<WorkItemPriority>('medium');
  const [status, setStatus] = useState<WorkItemStatus>('working');
  const [assignee, setAssignee] = useState('Raka Pratama');
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (title.trim().length < 3) {
      setError('Please enter a title with at least 3 characters.');
      return;
    }

    addWorkItem({
      title: title.trim(),
      project,
      priority,
      status,
      assignee,
    });

    pushToast({
      tone: 'success',
      title: 'Work item created',
      description: `"${title.trim()}" added to ${project}.`,
    });

    setTitle('');
    setError('');
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Create work item"
      description="Add a tracked task across Workspace, Kanban, and DataTables."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="wi-title"
            className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
          >
            Title
          </label>
          <input
            id="wi-title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError('');
            }}
            placeholder="e.g., Implement role permission matrix audit"
            className="h-10 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
          />
          {error && <p className="mt-1 text-xs text-rose-500">{error}</p>}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="wi-project"
              className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
            >
              Project
            </label>
            <select
              id="wi-project"
              value={project}
              onChange={(e) => setProject(e.target.value)}
              className="h-10 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)]"
            >
              <option value="Lumina Core">Lumina Core</option>
              <option value="Enterprise RBAC">Enterprise RBAC</option>
              <option value="Navigation Shell">Navigation Shell</option>
              <option value="Design System">Design System</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="wi-assignee"
              className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
            >
              Assignee
            </label>
            <select
              id="wi-assignee"
              value={assignee}
              onChange={(e) => setAssignee(e.target.value)}
              className="h-10 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)]"
            >
              <option value="Raka Pratama">Raka Pratama</option>
              <option value="Nadia Putri">Nadia Putri</option>
              <option value="Bima Santoso">Bima Santoso</option>
              <option value="Siti Rahma">Siti Rahma</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="wi-status"
              className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
            >
              Status
            </label>
            <select
              id="wi-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as WorkItemStatus)}
              className="h-10 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)]"
            >
              <option value="backlog">Backlog</option>
              <option value="not_started">Not started</option>
              <option value="working">Working on</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="wi-priority"
              className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
            >
              Priority
            </label>
            <select
              id="wi-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as WorkItemPriority)}
              className="h-10 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)]"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Add work item
          </Button>
        </div>
      </form>
    </Modal>
  );
}

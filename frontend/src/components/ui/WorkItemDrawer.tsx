import { useState, type FormEvent } from 'react';
import { ChatCircleText, Trash } from '@phosphor-icons/react';
import { useToast } from '../../context/ToastContext';
import { useWorkspaceData } from '../../context/WorkspaceDataContext';
import type { WorkItem, WorkItemPriority, WorkItemStatus } from '../../types/workspace';
import { Avatar } from './Avatar';
import { Badge } from './Badge';
import { Button } from './Button';
import { SlideOver } from './SlideOver';

interface WorkItemDrawerProps {
  item: WorkItem | null;
  onClose: () => void;
}

/** Contextual slide-over editor for inspecting, updating, or commenting on a work item. */
export function WorkItemDrawer({ item, onClose }: WorkItemDrawerProps) {
  const { updateWorkItem, deleteWorkItem, addCommentActivity } = useWorkspaceData();
  const { pushToast } = useToast();
  const [comment, setComment] = useState('');

  function handlePostComment(e: FormEvent) {
    e.preventDefault();
    if (!item || !comment.trim()) return;
    addCommentActivity(item, comment.trim());
    pushToast({
      tone: 'success',
      title: `Comment added to ${item.code}`,
    });
    setComment('');
  }

  return (
    <SlideOver
      open={Boolean(item)}
      onClose={onClose}
      title={item ? `${item.code} · ${item.project}` : 'Work Item'}
      subtitle={item ? `Target due date: ${item.dueDate}` : undefined}
    >
      {item && (
        <div className="space-y-6">
          <div>
            <Badge
              tone={
                item.priority === 'urgent'
                  ? 'danger'
                  : item.priority === 'high'
                    ? 'warning'
                    : 'neutral'
              }
            >
              {item.priority} priority
            </Badge>
            <h3 className="mt-2.5 text-base leading-snug font-semibold text-[var(--text-primary)]">
              {item.title}
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 text-xs">
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="drawer-status"
                className="font-medium text-[var(--text-secondary)]"
              >
                Status
              </label>
              <select
                id="drawer-status"
                value={item.status}
                onChange={(e) => {
                  updateWorkItem(item.id, {
                    status: e.target.value as WorkItemStatus,
                  });
                  pushToast({
                    tone: 'info',
                    title: `${item.code} status updated`,
                  });
                }}
                className="h-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--text-primary)]"
              >
                <option value="backlog">Backlog</option>
                <option value="not_started">Not started</option>
                <option value="working">Working on</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="drawer-priority"
                className="font-medium text-[var(--text-secondary)]"
              >
                Priority
              </label>
              <select
                id="drawer-priority"
                value={item.priority}
                onChange={(e) => {
                  updateWorkItem(item.id, {
                    priority: e.target.value as WorkItemPriority,
                  });
                }}
                className="h-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--text-primary)]"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="font-medium text-[var(--text-secondary)]">
                Assignee
              </span>
              <span className="inline-flex items-center gap-2 font-medium text-[var(--text-primary)]">
                <Avatar
                  initials={item.assigneeInitials}
                  name={item.assignee}
                  size="xs"
                />
                {item.assignee}
              </span>
            </div>
          </div>

          <form onSubmit={handlePostComment} className="space-y-2.5">
            <label
              htmlFor="drawer-comment"
              className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]"
            >
              <ChatCircleText className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
              Post activity comment
            </label>
            <textarea
              id="drawer-comment"
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share progress notes or link a PR..."
              className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
            <div className="flex justify-end">
              <Button type="submit" variant="primary" size="sm">
                Post comment
              </Button>
            </div>
          </form>

          <div className="border-t border-[var(--border-hairline)] pt-4">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Trash className="h-3.5 w-3.5 text-rose-500" aria-hidden="true" />}
              onClick={() => {
                deleteWorkItem(item.id);
                pushToast({ tone: 'info', title: `${item.code} deleted` });
                onClose();
              }}
              className="text-rose-500 hover:border-rose-500/40 hover:bg-rose-500/10"
            >
              Delete work item
            </Button>
          </div>
        </div>
      )}
    </SlideOver>
  );
}

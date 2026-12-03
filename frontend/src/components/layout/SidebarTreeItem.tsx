import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CaretRight } from '@phosphor-icons/react';
import { useNavigation } from '../../context/NavigationContext';
import type { NavItemConfig } from '../../types/navigation';
import { cn } from '../../utils/cn';
import { Badge } from '../ui/Badge';

function hasActiveDescendant(
  item: NavItemConfig,
  activeRoute: string,
): boolean {
  if (item.routeId === activeRoute) return true;
  return (
    item.children?.some((child) => hasActiveDescendant(child, activeRoute)) ??
    false
  );
}

interface SidebarTreeItemProps {
  item: NavItemConfig;
  depth?: number;
  onSelectLeaf?: () => void;
}

/** Recursive multi-level sidebar item with Phosphor duotone icons and sliding active pill. */
export function SidebarTreeItem({
  item,
  depth = 0,
  onSelectLeaf,
}: SidebarTreeItemProps) {
  const { activeRoute, navigate } = useNavigation();
  const hasChildren = Boolean(item.children && item.children.length > 0);
  const childActive = hasActiveDescendant(item, activeRoute);
  const isActive = item.routeId === activeRoute;

  const [expanded, setExpanded] = useState<boolean>(
    childActive || item.id === 'nav-dashboard',
  );

  const Icon = item.icon;

  function handleClick() {
    if (hasChildren) {
      setExpanded((prev) => !prev);
      return;
    }
    if (item.routeId) {
      navigate(item.routeId);
      onSelectLeaf?.();
    }
  }

  return (
    <li>
      <button
        type="button"
        onClick={handleClick}
        aria-expanded={hasChildren ? expanded : undefined}
        aria-current={isActive ? 'page' : undefined}
        style={{ paddingLeft: `${10 + depth * 14}px` }}
        className={cn(
          'relative flex min-h-[34px] w-full items-center justify-between gap-2 rounded-lg pr-2.5 py-1.5 text-left text-[13px] transition-colors',
          isActive
            ? 'font-medium text-[var(--text-primary)]'
            : childActive
              ? 'font-medium text-[var(--text-primary)]'
              : 'font-normal text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]/55 hover:text-[var(--text-primary)]',
        )}
      >
        {isActive && (
          <motion.span
            layoutId="lumina-active-nav"
            transition={{ type: 'spring', stiffness: 460, damping: 34 }}
            className="absolute inset-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
            aria-hidden="true"
          />
        )}

        <span className="relative z-10 flex min-w-0 items-center gap-2.5">
          {Icon ? (
            <Icon
              className={cn(
                'h-[17px] w-[17px] shrink-0',
                item.iconColorClass ??
                  (isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)]'),
              )}
              weight={item.iconWeight ?? (isActive ? 'duotone' : 'regular')}
              aria-hidden="true"
            />
          ) : (
            <span
              className={cn(
                'ml-1 h-1.5 w-1.5 shrink-0 rounded-full transition-colors',
                isActive ? 'bg-[var(--text-primary)]' : 'bg-[var(--border-strong)]',
              )}
              aria-hidden="true"
            />
          )}
          <span className="truncate">{item.label}</span>
        </span>

        <span className="relative z-10 flex shrink-0 items-center gap-1.5">
          {item.badge && (
            <Badge
              tone={item.badge.tone}
              className="rounded px-1.5 py-0 text-[10px]"
            >
              {item.badge.label}
            </Badge>
          )}
          {hasChildren && (
            <CaretRight
              className={cn(
                'h-3 w-3 text-[var(--text-muted)] transition-transform duration-150',
                expanded && 'rotate-90',
              )}
              aria-hidden="true"
            />
          )}
        </span>
      </button>

      {hasChildren && (
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-0.5 space-y-0.5 overflow-hidden"
            >
              {item.children!.map((child) => (
                <SidebarTreeItem
                  key={child.id}
                  item={child}
                  depth={depth + 1}
                  onSelectLeaf={onSelectLeaf}
                />
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      )}
    </li>
  );
}

import { Bell, SidebarSimple } from '@phosphor-icons/react';
import {
  ICON_RAIL_BOTTOM_ITEMS,
  ICON_RAIL_TOP_ITEMS,
} from '../../config/navigation.config';
import { useLayout } from '../../context/LayoutContext';
import { useNavigation } from '../../context/NavigationContext';
import { cn } from '../../utils/cn';
import { Avatar } from '../ui/Avatar';
import { LuminaLogo } from './LuminaLogo';

/** Far-left compact icon rail with Phosphor duotone active states. */
export function IconRail() {
  const { activeRoute, navigate } = useNavigation();
  const { config, toggleSidebar } = useLayout();

  if (config.preset === 'top-nav') return null;

  return (
    <aside
      aria-label="Primary rail"
      className="hidden w-[54px] shrink-0 flex-col items-center justify-between border-r border-[var(--border-hairline)] bg-[var(--bg-rail)] py-3 md:flex"
    >
      <div className="flex flex-col items-center gap-1.5">
        <button
          type="button"
          onClick={() => navigate('dashboard-v1')}
          aria-label="Lumina Home"
          title="Lumina Workspace"
          className="mb-1 flex h-9 w-9 items-center justify-center rounded-xl transition-transform hover:scale-105"
        >
          <LuminaLogo size={30} />
        </button>

        <button
          type="button"
          onClick={toggleSidebar}
          aria-label={config.sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          title={config.sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          className={cn(
            'flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]',
            config.sidebarOpen && 'text-[var(--text-primary)]',
          )}
        >
          <SidebarSimple className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>

        <div className="my-1 h-px w-5 bg-[var(--border-hairline)]" />

        {ICON_RAIL_TOP_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeRoute === item.routeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.routeId)}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              title={item.label}
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-xl transition-colors',
                isActive
                  ? 'bg-[var(--bg-subtle)] text-[var(--text-primary)] shadow-2xs'
                  : 'text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]/60 hover:text-[var(--text-primary)]',
              )}
            >
              <Icon
                className="h-[18px] w-[18px]"
                weight={isActive ? 'duotone' : 'regular'}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      <div className="flex flex-col items-center gap-1.5">
        <button
          type="button"
          onClick={() => navigate('mailbox')}
          aria-label="Notifications & inbox"
          title="Notifications & inbox"
          className="relative flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
        >
          <Bell className="h-[18px] w-[18px]" aria-hidden="true" />
          <span
            className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-amber-500"
            aria-hidden="true"
          />
        </button>

        {ICON_RAIL_BOTTOM_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeRoute === item.routeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.routeId)}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              title={item.label}
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-xl transition-colors',
                isActive
                  ? 'bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                  : 'text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]/60 hover:text-[var(--text-primary)]',
              )}
            >
              <Icon
                className="h-[18px] w-[18px]"
                weight={isActive ? 'duotone' : 'regular'}
                aria-hidden="true"
              />
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => navigate('projects')}
          aria-label="User profile"
          title="Muh Faiiz (Workspace Admin)"
          className="mt-1 rounded-full"
        >
          <Avatar initials="FA" name="Muh Faiiz" size="md" />
        </button>
      </div>
    </aside>
  );
}

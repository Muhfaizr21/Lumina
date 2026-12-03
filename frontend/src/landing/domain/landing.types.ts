import type { RouteId } from '../../types/navigation';

/** Anchor IDs matching Linear's top navigation flow. */
export type LandingSectionId =
  | 'architecture'
  | 'install'
  | 'analytics'
  | 'modules'
  | 'solid'
  | 'changelog';

/** CLI / terminal thread message inside Pillar 1 (Intake / Installation). */
export interface InstallThreadStep {
  readonly id: string;
  readonly author: string;
  readonly timestamp: string;
  readonly roleBadge: string;
  readonly explanation: string;
  readonly command: string;
}

/** Category filter for the 21-module Live Demo showcase. */
export type DemoModuleCategory =
  | 'all'
  | 'dashboards'
  | 'components'
  | 'apps'
  | 'enterprise';

/** Linear Agent-Window style module card mapped 1:1 to a live RouteId. */
export interface DemoModuleCardEntity {
  readonly routeId: RouteId;
  readonly title: string;
  readonly versionTag?: string;
  readonly category: Exclude<DemoModuleCategory, 'all'>;
  readonly promptDescription: string;
  readonly contextTag: string;
  readonly statusNote: string;
}

/** Changelog timeline item matching Linear's 4-node horizontal track. */
export interface ChangelogNodeEntity {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly dateLabel: string;
  readonly latest?: boolean;
  readonly targetRoute: RouteId;
}

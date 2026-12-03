import { LuminaLogo } from '../../components/layout/LuminaLogo';
import type { RouteId } from '../../types/navigation';
import { LUMINA_REPO_URL } from '../data/landing.catalog';
import type { LandingSectionId } from '../domain/landing.types';

interface LandingFooterProps {
  onNavigateSection: (sectionId: LandingSectionId) => void;
  onLaunchDemo: (routeId: RouteId) => void;
}

/** 1:1 Linear.app 6-column minimal footer with direct links to all 21 demo routes & docs. */
export function LandingFooter({
  onNavigateSection,
  onLaunchDemo,
}: LandingFooterProps) {
  return (
    <footer className="lp-footer-min">
      <div className="lp-wrap">
        <div className="lp-footer-cols">
          <div>
            <a
              href="#top"
              aria-label="Kembali ke atas"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={{ display: 'inline-flex' }}
            >
              <LuminaLogo size={24} className="rounded-full" />
            </a>
          </div>

          <div>
            <h3 className="lp-footer-col-title">Dashboards</h3>
            <ul className="lp-footer-ul">
              {(
                [
                  ['dashboard-v1', 'Workspace v1'],
                  ['dashboard-v2', 'Analytics v2'],
                  ['dashboard-v3', 'Commerce v3'],
                  ['widgets', 'Widgets'],
                  ['layout-options', 'Layout Options'],
                ] as const
              ).map(([route, label]) => (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => onLaunchDemo(route)}
                    className="lp-footer-a"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="lp-footer-col-title">Components</h3>
            <ul className="lp-footer-ul">
              {(
                [
                  ['charts', 'Charts Suite'],
                  ['ui-elements', 'UI Elements'],
                  ['forms', 'Forms & Wizard'],
                  ['tables', 'Tables & Grid'],
                ] as const
              ).map(([route, label]) => (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => onLaunchDemo(route)}
                    className="lp-footer-a"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="lp-footer-col-title">Applications</h3>
            <ul className="lp-footer-ul">
              {(
                [
                  ['kanban', 'Kanban Board'],
                  ['calendar', 'Calendar'],
                  ['mailbox', 'Mailbox'],
                  ['projects', 'Projects & Pages'],
                  ['gallery', 'Gallery'],
                  ['extras', 'Auth & Errors'],
                ] as const
              ).map(([route, label]) => (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => onLaunchDemo(route)}
                    className="lp-footer-a"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="lp-footer-col-title">Enterprise</h3>
            <ul className="lp-footer-ul">
              {(
                [
                  ['rbac', 'Users & RBAC'],
                  ['settings', 'System Settings'],
                  ['docs', 'Documentation'],
                  ['multi-level-1', 'Multi-Level L1'],
                  ['multi-level-2', 'Multi-Level L2'],
                  ['multi-level-3', 'Multi-Level L3'],
                ] as const
              ).map(([route, label]) => (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => onLaunchDemo(route)}
                    className="lp-footer-a"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="lp-footer-col-title">Resources</h3>
            <ul className="lp-footer-ul">
              <li>
                <a
                  href="#install"
                  className="lp-footer-a"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('install');
                  }}
                >
                  Panduan Instalasi
                </a>
              </li>
              <li>
                <a
                  href="#solid"
                  className="lp-footer-a"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('solid');
                  }}
                >
                  Arsitektur SOLID
                </a>
              </li>
              <li>
                <a
                  href="#changelog"
                  className="lp-footer-a"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('changelog');
                  }}
                >
                  Changelog
                </a>
              </li>
              <li>
                <a
                  href={LUMINA_REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="lp-footer-a"
                >
                  GitHub ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="lp-footer-legal">
          <a
            href={LUMINA_REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="lp-footer-a"
          >
            Lumina v5.0 Open Source
          </a>
          <button
            type="button"
            onClick={() => onNavigateSection('solid')}
            className="lp-footer-a"
          >
            Clean Code · DDD · SOLID
          </button>
          <button
            type="button"
            onClick={() => onLaunchDemo('dashboard-v1')}
            className="lp-footer-a"
          >
            Live Workspace Demo
          </button>
        </div>
      </div>
    </footer>
  );
}

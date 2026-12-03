import { List, X } from '@phosphor-icons/react';
import { LuminaLogo } from '../../components/layout/LuminaLogo';
import type { RouteId } from '../../types/navigation';
import { LUMINA_REPO_URL } from '../data/landing.catalog';
import type { LandingSectionId } from '../domain/landing.types';

interface LandingNavbarProps {
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onNavigateSection: (sectionId: LandingSectionId) => void;
  onLaunchDemo: (routeId?: RouteId) => void;
}

const NAV_LINKS: readonly { id: LandingSectionId; label: string }[] = [
  { id: 'architecture', label: 'Product' },
  { id: 'install', label: 'Instalasi' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'modules', label: 'Modules' },
  { id: 'solid', label: 'SOLID' },
  { id: 'changelog', label: 'Changelog' },
];

/** 1:1 Linear.app sticky 73px header: left mark + name, right muted links + divider + GitHub + pill CTA. */
export function LandingNavbar({
  mobileMenuOpen,
  onToggleMobileMenu,
  onNavigateSection,
  onLaunchDemo,
}: LandingNavbarProps) {
  return (
    <header className="lp-nav-bar">
      <div className="lp-wrap lp-nav-inner">
        <a
          href="#top"
          className="lp-nav-logo"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <LuminaLogo size={22} className="rounded-full" />
          <span>Lumina</span>
        </a>

        <div className="lp-nav-right">
          <nav
            className="lp-nav-links-desktop"
            style={{ display: 'flex', alignItems: 'center', gap: 2 }}
            aria-label="Navigasi utama"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="lp-nav-item"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection(item.id);
                }}
              >
                {item.label}
              </a>
            ))}
            <span className="lp-nav-divider" aria-hidden="true" />
            <a
              href={LUMINA_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="lp-nav-item"
            >
              GitHub
            </a>
          </nav>

          <button
            type="button"
            onClick={() => onLaunchDemo('dashboard-v1')}
            className="lp-pill-cta lp-pill-cta-nav"
            style={{ marginLeft: 8 }}
          >
            Live Demo
          </button>

          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="lp-mobile-menu"
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            className="lp-burger-btn"
            style={{ marginLeft: 8 }}
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <List className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="lp-mobile-menu"
          className="lp-mobile-menu"
          aria-label="Navigasi mobile"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="lp-mobile-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection(item.id);
              }}
            >
              <span>{item.label}</span>
              <span style={{ color: 'var(--lp-fg-muted)' }}>→</span>
            </a>
          ))}
          <a
            href={LUMINA_REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="lp-mobile-link"
          >
            <span>GitHub Repository</span>
            <span style={{ color: 'var(--lp-fg-muted)' }}>↗</span>
          </a>
        </nav>
      )}
    </header>
  );
}

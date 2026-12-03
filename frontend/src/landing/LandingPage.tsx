import type { RouteId } from '../types/navigation';
import { useLandingController } from './application/useLandingController';
import { ArchitectureSolidSection } from './components/ArchitectureSolidSection';
import { ChangelogAndCtaSection } from './components/ChangelogAndCtaSection';
import { HeroShowcaseSection } from './components/HeroShowcaseSection';
import { InstallationGuideSection } from './components/InstallationGuideSection';
import { InteractivePreviewSection } from './components/InteractivePreviewSection';
import { LandingFooter } from './components/LandingFooter';
import { LandingNavbar } from './components/LandingNavbar';
import { ModuleCatalogSection } from './components/ModuleCatalogSection';
import './styles/landing.css';

export interface LandingPageProps {
  onOpenDemo: (routeId?: RouteId) => void;
}

/**
 * Isolated Lumina Landing Page bounded context mirroring https://linear.app 1:1.
 * Imports its own standalone `./styles/landing.css` chunk so zero CSS rules
 * are mixed into the Admin Workspace stylesheet (`src/index.css`).
 */
export function LandingPage({ onOpenDemo }: LandingPageProps) {
  const ctrl = useLandingController({ onOpenDemo });

  return (
    <div className="lp-root">
      <a href="#lp-main" className="lp-skip-link">
        Langsung ke konten utama
      </a>

      <LandingNavbar
        mobileMenuOpen={ctrl.mobileMenuOpen}
        onToggleMobileMenu={() => ctrl.setMobileMenuOpen((prev) => !prev)}
        onNavigateSection={ctrl.scrollToSection}
        onLaunchDemo={ctrl.launchDemo}
      />

      <main id="lp-main">
        <HeroShowcaseSection
          copiedKey={ctrl.copiedKey}
          onCopyText={ctrl.copyText}
          onLaunchDemo={ctrl.launchDemo}
          onNavigateSection={ctrl.scrollToSection}
        />

        <InstallationGuideSection
          copiedKey={ctrl.copiedKey}
          onCopyText={ctrl.copyText}
          onLaunchDemo={ctrl.launchDemo}
        />

        <InteractivePreviewSection onLaunchDemo={ctrl.launchDemo} />

        <ModuleCatalogSection
          activeCategory={ctrl.activeCategory}
          moduleQuery={ctrl.moduleQuery}
          visibleModules={ctrl.visibleModules}
          totalFilteredCount={ctrl.filteredModules.length}
          showAllModules={ctrl.showAllModules}
          onToggleShowAll={() => ctrl.setShowAllModules((prev) => !prev)}
          onSelectCategory={ctrl.setActiveCategory}
          onChangeQuery={ctrl.setModuleQuery}
          onLaunchDemo={ctrl.launchDemo}
        />

        <ArchitectureSolidSection onLaunchDemo={ctrl.launchDemo} />

        <ChangelogAndCtaSection onLaunchDemo={ctrl.launchDemo} />
      </main>

      <LandingFooter
        onNavigateSection={ctrl.scrollToSection}
        onLaunchDemo={ctrl.launchDemo}
      />
    </div>
  );
}

export default LandingPage;

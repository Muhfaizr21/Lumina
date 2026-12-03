import { useCallback, useMemo, useState } from 'react';
import type { RouteId } from '../../types/navigation';
import { DEMO_MODULE_CARDS } from '../data/landing.catalog';
import type {
  DemoModuleCategory,
  LandingSectionId,
} from '../domain/landing.types';

export interface LandingControllerProps {
  onOpenDemo: (routeId?: RouteId) => void;
}

/**
 * Clean Application Controller Hook (SRP + DIP) managing interactive state
 * for the Linear-architecture Lumina Landing Page.
 */
export function useLandingController({ onOpenDemo }: LandingControllerProps) {
  const [activeCategory, setActiveCategory] =
    useState<DemoModuleCategory>('all');
  const [moduleQuery, setModuleQuery] = useState('');
  const [showAllModules, setShowAllModules] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredModules = useMemo(() => {
    const normalized = moduleQuery.trim().toLowerCase();
    return DEMO_MODULE_CARDS.filter((card) => {
      const matchesCategory =
        activeCategory === 'all' || card.category === activeCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        card.title.toLowerCase().includes(normalized) ||
        card.promptDescription.toLowerCase().includes(normalized) ||
        card.routeId.toLowerCase().includes(normalized)
      );
    });
  }, [activeCategory, moduleQuery]);

  const visibleModules = useMemo(() => {
    if (showAllModules || activeCategory !== 'all' || moduleQuery.trim() !== '') {
      return filteredModules;
    }
    return filteredModules.slice(0, 8);
  }, [filteredModules, showAllModules, activeCategory, moduleQuery]);

  const copyText = useCallback((key: string, value: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    globalThis.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 2000);
  }, []);

  const scrollToSection = useCallback((sectionId: LandingSectionId) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const launchDemo = useCallback(
    (routeId: RouteId = 'dashboard-v1') => {
      setMobileMenuOpen(false);
      onOpenDemo(routeId);
    },
    [onOpenDemo],
  );

  return {
    activeCategory,
    setActiveCategory,
    moduleQuery,
    setModuleQuery,
    filteredModules,
    visibleModules,
    showAllModules,
    setShowAllModules,
    copiedKey,
    copyText,
    mobileMenuOpen,
    setMobileMenuOpen,
    scrollToSection,
    launchDemo,
  };
}

import { ArrowRight, MagnifyingGlass } from '@phosphor-icons/react';
import { LuminaLogo } from '../../components/layout/LuminaLogo';
import type { RouteId } from '../../types/navigation';
import type {
  DemoModuleCardEntity,
  DemoModuleCategory,
} from '../domain/landing.types';

interface ModuleCatalogSectionProps {
  activeCategory: DemoModuleCategory;
  moduleQuery: string;
  visibleModules: readonly DemoModuleCardEntity[];
  totalFilteredCount: number;
  showAllModules: boolean;
  onToggleShowAll: () => void;
  onSelectCategory: (cat: DemoModuleCategory) => void;
  onChangeQuery: (q: string) => void;
  onLaunchDemo: (routeId: RouteId) => void;
}

const CATEGORIES: readonly { id: DemoModuleCategory; label: string }[] = [
  { id: 'all', label: 'Unggulan & Semua (21)' },
  { id: 'dashboards', label: 'Dashboards' },
  { id: 'components', label: 'UI, Forms & Tables' },
  { id: 'apps', label: 'Kanban, Mail & Auth' },
  { id: 'enterprise', label: 'RBAC & Multi-Level' },
];

/**
 * Pillar 3 (1:1 match to Linear's 4-column dark Window showcase,
 * powering Lumina's instant interactive Live Preview across all 21 modules).
 */
export function ModuleCatalogSection({
  activeCategory,
  moduleQuery,
  visibleModules,
  totalFilteredCount,
  showAllModules,
  onToggleShowAll,
  onSelectCategory,
  onChangeQuery,
  onLaunchDemo,
}: ModuleCatalogSectionProps) {
  const canExpand =
    !showAllModules &&
    activeCategory === 'all' &&
    moduleQuery.trim() === '' &&
    totalFilteredCount > visibleModules.length;

  return (
    <section id="modules" className="lp-pillar-sec">
      <div className="lp-wrap">
        <div className="lp-pillar-head">
          <h2 className="lp-pillar-h2">
            Satu ekosistem,
            <br />
            21 modul siap pakai
          </h2>

          <div>
            <p className="lp-pillar-lead">
              Berhenti merakit ulang tabel, autentikasi, dan panel kontrol dari
              nol setiap memulai produk baru. Uji langsung seluruh modul khas
              Lumina di bawah ini dan masuk ke layar interaktifnya dalam satu klik.
            </p>
            <button
              type="button"
              onClick={() => onLaunchDemo('dashboard-v1')}
              className="lp-learn-link"
            >
              <span>Masuk ke Live Workspace</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Category Filter Pills + Search */}
        <div className="lp-filter-bar">
          <div className="lp-cat-tabs" role="group" aria-label="Filter kategori modul">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                aria-pressed={activeCategory === cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className="lp-cat-btn"
              >
                {cat.label}
              </button>
            ))}
          </div>

          <label className="lp-search-pill">
            <MagnifyingGlass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="sr-only">Cari modul demo</span>
            <input
              type="search"
              value={moduleQuery}
              onChange={(e) => onChangeQuery(e.target.value)}
              placeholder="Cari modul (kanban, rbac)..."
            />
          </label>
        </div>

        {/* 4-Column Dark Window Cards matching Linear slice_06 */}
        {visibleModules.length === 0 ? (
          <div
            style={{
              marginTop: 24,
              padding: '36px 24px',
              borderRadius: 12,
              border: '1px solid var(--lp-border)',
              background: '#0b0c0e',
              textAlign: 'center',
            }}
          >
            <div style={{ color: 'var(--lp-fg-lead)', fontSize: 15 }}>
              Tidak ditemukan modul untuk &ldquo;{moduleQuery}&rdquo;.
            </div>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onChangeQuery('');
              }}
              className="lp-pill-dark-lg"
              style={{ marginTop: 16 }}
            >
              Reset pencarian
            </button>
          </div>
        ) : (
          <div className="lp-agent-cards-grid">
            {visibleModules.map((mod) => (
              <button
                key={mod.routeId}
                type="button"
                onClick={() => onLaunchDemo(mod.routeId)}
                className="lp-window-card"
              >
                <div>
                  {/* Window Top Bar */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 7,
                        fontSize: 13,
                        fontWeight: 500,
                        color: 'var(--lp-fg)',
                      }}
                    >
                      <LuminaLogo size={15} className="rounded-full" />
                      <span>{mod.title}</span>
                      {mod.versionTag && (
                        <span
                          style={{
                            padding: '1px 6px',
                            borderRadius: 4,
                            background: 'rgba(255,255,255,0.07)',
                            color: 'var(--lp-fg-muted)',
                            fontSize: 11,
                            fontWeight: 400,
                          }}
                        >
                          {mod.versionTag}
                        </span>
                      )}
                    </span>

                    <span
                      style={{
                        fontSize: 11,
                        color: 'var(--lp-fg-muted)',
                        letterSpacing: 4,
                      }}
                      aria-hidden="true"
                    >
                      - ↗ ×
                    </span>
                  </div>

                  {/* Inner Prompt Description Box */}
                  <div className="lp-window-prompt">{mod.promptDescription}</div>

                  {/* Context Route Reference */}
                  <div
                    style={{
                      marginTop: 10,
                      textAlign: 'right',
                      fontFamily: 'var(--lp-mono)',
                      fontSize: 11,
                      color: 'var(--lp-fg-muted)',
                    }}
                  >
                    ◐ {mod.contextTag}
                  </div>
                </div>

                {/* Bottom Live Status */}
                <div
                  style={{
                    paddingTop: 10,
                    borderTop: '1px solid var(--lp-border-faint)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: 12,
                    color: 'var(--lp-fg-muted)',
                  }}
                >
                  <span>{mod.statusNote}</span>
                  <span style={{ color: 'var(--lp-fg)' }}>Buka →</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {(canExpand || showAllModules) && activeCategory === 'all' && moduleQuery.trim() === '' && (
          <div style={{ marginTop: 24, textAlign: 'center' }}>
            <button
              type="button"
              onClick={onToggleShowAll}
              className="lp-pill-dark-lg"
            >
              {showAllModules
                ? 'Ringkas tampilan (8 modul unggulan)'
                : `Tampilkan seluruh ${totalFilteredCount} modul ekosistem Lumina`}
            </button>
          </div>
        )}

        {/* Sub-Features Row */}
        <div className="lp-subfeatures">
          <div className="lp-subfeatures-label">Pintasan Cepat</div>
          <div className="lp-subfeatures-cols">
            <div className="lp-subfeatures-col">
              <button type="button" onClick={() => onLaunchDemo('kanban')} className="lp-plus-link">
                <span>Physics Kanban Board</span>
                <span className="lp-plus">+</span>
              </button>
              <button type="button" onClick={() => onLaunchDemo('tables')} className="lp-plus-link">
                <span>TanStack DataGrid v9</span>
                <span className="lp-plus">+</span>
              </button>
            </div>

            <div className="lp-subfeatures-col">
              <button type="button" onClick={() => onLaunchDemo('extras')} className="lp-plus-link">
                <span>Split-View Auth &amp; Errors</span>
                <span className="lp-plus">+</span>
              </button>
              <button type="button" onClick={() => onLaunchDemo('rbac')} className="lp-plus-link">
                <span>Users &amp; RBAC Matrix</span>
                <span className="lp-plus">+</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

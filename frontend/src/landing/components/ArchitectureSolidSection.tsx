import { ArrowRight } from '@phosphor-icons/react';
import type { RouteId } from '../../types/navigation';

interface ArchitectureSolidSectionProps {
  onLaunchDemo: (routeId: RouteId) => void;
}

const SOLID_AUDIT_ITEMS: readonly {
  code: string;
  title: string;
  route: RouteId;
  active?: boolean;
}[] = [
  { code: 'DDD-01', title: 'Isolasi penuh src/landing/ & landing.css', route: 'docs', active: true },
  { code: 'SRP-02', title: '5 Provider Context terfokus satu tugas', route: 'settings', active: true },
  { code: 'OCP-03', title: 'Deklarasi rute di navigation.config.ts', route: 'multi-level-1', active: true },
  { code: 'ISP-04', title: 'Kontrak generik DataTable<T extends object>', route: 'tables' },
  { code: 'DIP-05', title: 'Plugin subpath CSR icon Vite 8 (~14.6kB)', route: 'dashboard-v1' },
];

/**
 * Pillar 4 (1:1 match to Linear's "Build, review, and ship" Code Diff showcase in slice_07 & slice_08):
 * 2-col header + left Audit list overlapped by wide side-by-side Code Diff window + Sub-grid.
 */
export function ArchitectureSolidSection({
  onLaunchDemo,
}: ArchitectureSolidSectionProps) {
  return (
    <section id="solid" className="lp-pillar-sec">
      <div className="lp-wrap">
        <div className="lp-pillar-head">
          <h2 className="lp-pillar-h2">
            Kode bersih yang
            <br />
            tumbuh bersama tim
          </h2>

          <div>
            <p className="lp-pillar-lead">
              Perluas pohon navigasi bertingkat, daftarkan modul lazy-loaded baru,
              atau selaraskan palet merek melalui satu berkas deklaratif. Fondasi
              DDD dan SOLID menjaga basis kode tetap rapi hingga ratusan fitur.
            </p>
            <button
              type="button"
              onClick={() => onLaunchDemo('docs')}
              className="lp-learn-link"
            >
              <span>Inspeksi dokumentasi teknis</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Left Audit List + Right Side-by-Side Syntax Code Diff Window */}
        <div className="lp-diff-stage">
          <div className="lp-diff-list">
            <div style={{ fontSize: 12.5, color: 'var(--lp-fg-lead)', marginBottom: 12 }}>
              <span style={{ color: 'var(--lp-green)', marginRight: 6 }}>●</span>
              Verified Principles <span style={{ color: 'var(--lp-fg-muted)' }}>5</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {SOLID_AUDIT_ITEMS.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onLaunchDemo(item.route)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '8px 6px',
                    borderRadius: 6,
                    border: 'none',
                    background: 'transparent',
                    textAlign: 'left',
                    fontSize: 12.5,
                    color: item.active ? 'var(--lp-fg)' : 'var(--lp-fg-muted)',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--lp-mono)',
                      fontSize: 11,
                      color: 'var(--lp-fg-muted)',
                      flexShrink: 0,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.code}
                  </span>
                  <span style={{ color: item.active ? 'var(--lp-green)' : 'var(--lp-amber)' }}>
                    {item.active ? '●' : '◐'}
                  </span>
                  <span
                    style={{
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="lp-diff-editor">
            <div
              style={{
                padding: '11px 16px',
                borderBottom: '1px solid var(--lp-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: 12,
                fontFamily: 'var(--lp-mono)',
                color: 'var(--lp-fg-muted)',
              }}
            >
              <span>frontend/src/App.tsx · CSS &amp; Bounded Context Split</span>
              <span>Lumina v5.0 ▾</span>
            </div>

            <div className="lp-diff-cols">
              {/* Left Diff Pane */}
              <div style={{ padding: '14px 0' }}>
                {[
                  ['01', "import { lazy, Suspense } from 'react';", 'none'],
                  ['02', "import { NavigationProvider } from './context/NavigationContext';", 'none'],
                  ['03', "- import './landing-mixed-into-admin.css';", 'del'],
                  ['04', "+ const loadLanding = () => import('./landing/LandingPage');", 'add'],
                  ['05', "+ const loadAppShell = () => import('./components/layout/AppShell');", 'add'],
                  ['06', '', 'none'],
                  ['07', 'export function SurfaceRouter() {', 'none'],
                  ['08', '  const { surfaceMode, openDemo } = useNavigation();', 'none'],
                  ['09', '+ if (surfaceMode === "landing") {', 'add'],
                  ['10', '+   return <LandingPage onOpenDemo={openDemo} />;', 'add'],
                  ['11', '+ }', 'add'],
                  ['12', '  return <AppShell><ActiveRouteView /></AppShell>;', 'none'],
                  ['13', '}', 'none'],
                ].map(([num, code, kind]) => {
                  const bg =
                    kind === 'del'
                      ? 'rgba(235, 87, 87, 0.14)'
                      : kind === 'add'
                        ? 'rgba(76, 183, 130, 0.13)'
                        : 'transparent';
                  const fg =
                    kind === 'del'
                      ? '#ff9b9b'
                      : kind === 'add'
                        ? '#8ce6b6'
                        : '#d0d6e0';
                  return (
                    <div
                      key={num}
                      style={{
                        display: 'flex',
                        gap: 14,
                        padding: '1px 16px',
                        background: bg,
                        color: fg,
                        whiteSpace: 'pre',
                        overflowX: 'auto',
                      }}
                    >
                      <span style={{ color: '#59606d', userSelect: 'none' }}>{num}</span>
                      <span>{code}</span>
                    </div>
                  );
                })}
              </div>

              {/* Right Diff Summary Pane */}
              <div
                className="lp-diff-right-pane"
                style={{
                  borderLeft: '1px solid var(--lp-border)',
                  padding: '14px 16px',
                  color: 'var(--lp-fg-muted)',
                }}
              >
                <div style={{ color: 'var(--lp-fg-lead)', marginBottom: 8 }}>
                  // Output dist/assets/
                </div>
                <div style={{ color: '#8ce6b6' }}>+ LandingPage.css (3.75 kB gzip)</div>
                <div style={{ color: '#8ce6b6' }}>+ index.css       (11.85 kB gzip)</div>
                <div style={{ color: '#8ce6b6' }}>+ index.js        (14.60 kB gzip)</div>
                <div style={{ marginTop: 14, color: 'var(--lp-fg-muted)' }}>
                  // Open/Closed Navigation
                </div>
                <div>navigation.config.ts</div>
                <div>├─ SIDEBAR_SECTIONS (21 routes)</div>
                <div>├─ ICON_RAIL_TOP_ITEMS</div>
                <div>└─ QUICK_COMMANDS (⌘K)</div>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-Features Row */}
        <div className="lp-subfeatures">
          <div className="lp-subfeatures-label">Arsitektur</div>
          <div className="lp-subfeatures-cols">
            <div className="lp-subfeatures-col">
              <button type="button" onClick={() => onLaunchDemo('docs')} className="lp-plus-link">
                <span>DDD Bounded Contexts</span>
                <span className="lp-plus">+</span>
              </button>
              <button type="button" onClick={() => onLaunchDemo('ui-elements')} className="lp-plus-link">
                <span>Isolated CSS Bundles</span>
                <span className="lp-plus">+</span>
              </button>
              <button type="button" onClick={() => onLaunchDemo('tables')} className="lp-plus-link">
                <span>Strict TypeScript Generics</span>
                <span className="lp-plus">+</span>
              </button>
            </div>

            <div className="lp-subfeatures-col">
              <button type="button" onClick={() => onLaunchDemo('multi-level-1')} className="lp-plus-link">
                <span>Recursive Treeview L1-L3</span>
                <span className="lp-plus">+</span>
              </button>
              <button type="button" onClick={() => onLaunchDemo('forms')} className="lp-plus-link">
                <span>Multi-Step Form Wizard</span>
                <span className="lp-plus">+</span>
              </button>
              <button type="button" onClick={() => onLaunchDemo('settings')} className="lp-plus-link">
                <span>Dual Theme WCAG AA</span>
                <span className="lp-plus">+</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

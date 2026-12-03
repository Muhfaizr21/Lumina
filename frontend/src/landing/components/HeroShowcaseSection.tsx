import {
  ArrowRight,
  ChartLineUp,
  Check,
  Copy,
  FolderOpen,
  GitBranch,
  Kanban,
  Lightning,
  MagnifyingGlass,
  ShieldCheck,
  SquaresFour,
  Table,
  TerminalWindow,
} from '@phosphor-icons/react';
import { LuminaLogo } from '../../components/layout/LuminaLogo';
import type { RouteId } from '../../types/navigation';
import { LUMINA_CLONE_CMD } from '../data/landing.catalog';
import type { LandingSectionId } from '../domain/landing.types';

interface HeroShowcaseSectionProps {
  copiedKey: string | null;
  onCopyText: (key: string, text: string) => void;
  onLaunchDemo: (routeId?: RouteId) => void;
  onNavigateSection: (sectionId: LandingSectionId) => void;
}

/** Crisp 1px wireframe isometric architectural schematics matching Linear FIG 0.1, FIG 0.2, FIG 0.3. */
function IsometricFigure({ index }: { index: 1 | 2 | 3 }) {
  if (index === 1) {
    // FIG 0.1: Stacked isometric layers with floating top slab & projection lines
    const layers = [148, 134, 120, 106, 92];
    return (
      <svg
        viewBox="0 0 280 260"
        width="265"
        height="250"
        fill="none"
        aria-hidden="true"
      >
        {layers.map((cy, idx) => (
          <polygon
            key={cy}
            points={`140,${cy - 44} 236,${cy} 140,${cy + 44} 44,${cy}`}
            fill="#08090a"
            stroke={`rgba(255,255,255,${0.14 + idx * 0.03})`}
            strokeWidth="1"
          />
        ))}
        {/* Dashed vertical alignment guides */}
        <line x1="44" y1="62" x2="44" y2="92" stroke="rgba(255,255,255,0.22)" strokeDasharray="2 3" />
        <line x1="140" y1="106" x2="140" y2="136" stroke="rgba(255,255,255,0.22)" strokeDasharray="2 3" />
        <line x1="236" y1="62" x2="236" y2="92" stroke="rgba(255,255,255,0.22)" strokeDasharray="2 3" />
        {/* Floating top precision slab */}
        <polygon
          points="140,18 236,62 140,106 44,62"
          fill="#0b0c0e"
          stroke="rgba(255,255,255,0.38)"
          strokeWidth="1"
        />
        <ellipse
          cx="140"
          cy="62"
          rx="42"
          ry="20"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1"
        />
        <line x1="106" y1="62" x2="174" y2="62" stroke="rgba(255,255,255,0.18)" />
        <line x1="114" y1="68" x2="166" y2="68" stroke="rgba(255,255,255,0.18)" />
      </svg>
    );
  }

  if (index === 2) {
    // FIG 0.2: Modular 2x2 isometric cubes (DDD & SOLID bounded contexts)
    const drawCube = (cx: number, cy: number, h: number, strokeAlpha: number) => {
      const w = 44;
      const dy = 24;
      const top = `${cx},${cy - dy} ${cx + w},${cy} ${cx},${cy + dy} ${cx - w},${cy}`;
      const left = `${cx - w},${cy} ${cx},${cy + dy} ${cx},${cy + dy + h} ${cx - w},${cy + h}`;
      const right = `${cx + w},${cy} ${cx},${cy + dy} ${cx},${cy + dy + h} ${cx + w},${cy + h}`;
      return (
        <g key={`${cx}-${cy}`}>
          <polygon points={left} fill="#08090a" stroke={`rgba(255,255,255,${strokeAlpha * 0.75})`} strokeWidth="1" />
          <polygon points={right} fill="#0a0b0d" stroke={`rgba(255,255,255,${strokeAlpha * 0.75})`} strokeWidth="1" />
          <polygon points={top} fill="#0d0e11" stroke={`rgba(255,255,255,${strokeAlpha})`} strokeWidth="1" />
          <circle cx={cx} cy={cy - dy + 9} r="1.2" fill="rgba(255,255,255,0.35)" />
          <circle cx={cx - 5} cy={cy - dy + 12} r="1.2" fill="rgba(255,255,255,0.28)" />
          <circle cx={cx + 5} cy={cy - dy + 12} r="1.2" fill="rgba(255,255,255,0.28)" />
        </g>
      );
    };

    return (
      <svg viewBox="0 0 280 260" width="275" height="255" fill="none" aria-hidden="true">
        {drawCube(140, 56, 56, 0.32)}
        {drawCube(192, 92, 62, 0.34)}
        {drawCube(88, 96, 68, 0.38)}
        {drawCube(140, 142, 48, 0.42)}
      </svg>
    );
  }

  // FIG 0.3: Ascending diagonal velocity planes (~14.6 kB fast bundle chunks)
  const steps = Array.from({ length: 10 }, (_, idx) => idx);
  return (
    <svg viewBox="0 0 280 260" width="270" height="250" fill="none" aria-hidden="true">
      {steps.slice().reverse().map((step) => {
        const x0 = 64 + step * 11;
        const y0 = 186 - step * 6;
        const widthIso = 78;
        const dyIso = 40;
        const height = 8 + step * 11;
        const pts = `${x0},${y0} ${x0 + widthIso},${y0 + dyIso} ${x0 + widthIso},${y0 + dyIso - height} ${x0},${y0 - height}`;
        return (
          <polygon
            key={step}
            points={pts}
            fill="#090a0c"
            stroke={`rgba(255,255,255,${0.16 + step * 0.024})`}
            strokeWidth="1"
          />
        );
      })}
    </svg>
  );
}

/**
 * Sections 1 & 2 (1:1 Linear.app Hero + Metallic Bezel App Frame + Floating Launcher +
 * Tech Stack Wordmarks + Split-Tone 48px Statement + FIG 0.1-0.3 Isometric Schematics).
 */
export function HeroShowcaseSection({
  copiedKey,
  onCopyText,
  onLaunchDemo,
  onNavigateSection,
}: HeroShowcaseSectionProps) {
  const isCloneCopied = copiedKey === 'hero-clone';

  return (
    <>
      <section id="top" className="lp-hero-sec">
        <div className="lp-wrap">
          <h1 className="lp-h1">
            Ruang kerja presisi untuk
            <br />
            produk dan tim skala enterprise
          </h1>

          <div className="lp-hero-subrow">
            <p className="lp-hero-sub">
              Fondasi antarmuka React 19 berkecepatan tinggi untuk konsol operasional, analitik real-time, dan kendali sistem internal.
            </p>

            <button
              type="button"
              onClick={() => onLaunchDemo('dashboard-v1')}
              className="lp-hero-newlink"
            >
              <strong>Lumina v5.0</strong>
              <span>Jelajahi 21 Modul Interaktif</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Metallic Bezel Frame + 2-Pane Linear/Lumina App + Floating Launcher */}
          <div className="lp-hero-bezel">
            <div className="lp-hero-app">
              {/* Left Sidebar */}
              <aside className="lp-app-sidebar" aria-label="Menu cepat demo">
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '4px 6px 14px',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        fontSize: 13.5,
                        fontWeight: 500,
                        color: 'var(--lp-fg)',
                      }}
                    >
                      <LuminaLogo size={18} className="rounded-full" />
                      <span>Lumina</span>
                      <span style={{ color: 'var(--lp-fg-muted)', fontSize: 11 }}>▾</span>
                    </span>

                    <span style={{ display: 'inline-flex', gap: 8, color: 'var(--lp-fg-muted)' }}>
                      <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
                      <TerminalWindow className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {(
                      [
                        ['dashboard-v1', 'Workspace v1', Lightning, true],
                        ['dashboard-v2', 'Analytics v2', ChartLineUp, false],
                        ['kanban', 'Kanban Sprint', Kanban, false],
                        ['tables', 'TanStack Grid', Table, false],
                      ] as const
                    ).map(([route, label, IconComp, active]) => (
                      <button
                        key={route}
                        type="button"
                        data-active={active}
                        onClick={() => onLaunchDemo(route)}
                        className="lp-app-navbtn"
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                          <IconComp className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{label}</span>
                        </span>
                      </button>
                    ))}
                  </div>

                  <div
                    style={{
                      marginTop: 18,
                      padding: '0 8px 6px',
                      fontSize: 11.5,
                      color: 'var(--lp-fg-muted)',
                    }}
                  >
                    Workspace ▾
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {(
                      [
                        ['layout-options', '4 Layout Presets', SquaresFour],
                        ['projects', 'Projects & Pages', FolderOpen],
                        ['rbac', 'Users & RBAC', ShieldCheck],
                        ['multi-level-1', 'Multi-Level Tree', GitBranch],
                      ] as const
                    ).map(([route, label, IconComp]) => (
                      <button
                        key={route}
                        type="button"
                        onClick={() => onLaunchDemo(route)}
                        className="lp-app-navbtn"
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                          <IconComp className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{label}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ borderTop: '1px solid var(--lp-border)', paddingTop: 10 }}>
                  <div style={{ padding: '0 8px 6px', fontSize: 11.5, color: 'var(--lp-fg-muted)' }}>
                    Pintasan Cepat ▾
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigateSection('install')}
                    className="lp-app-navbtn"
                    data-active="true"
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ color: 'var(--lp-amber)' }}>●</span>
                      <span>Quickstart &amp; CLI</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onLaunchDemo('extras')}
                    className="lp-app-navbtn"
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ color: 'var(--lp-indigo)' }}>◆</span>
                      <span>Auth &amp; Error Views</span>
                    </span>
                  </button>
                </div>
              </aside>

              {/* Center Issue / Quickstart Document Canvas */}
              <div className="lp-app-main">
                <div className="lp-app-topbar">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ color: 'var(--lp-amber)' }}>◐</span>
                    <span style={{ color: 'var(--lp-fg-muted)', fontFamily: 'var(--lp-mono)', fontSize: 12 }}>
                      LUM-500
                    </span>
                    <span style={{ color: 'var(--lp-fg)', fontWeight: 500 }}>
                      Panduan Instalasi &amp; Live Workspace
                    </span>
                    <span style={{ color: 'var(--lp-amber)', marginLeft: 4 }}>★</span>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      color: 'var(--lp-fg-muted)',
                      fontSize: 12,
                      fontFamily: 'var(--lp-mono)',
                    }}
                  >
                    <span>21 / 21 modul</span>
                    <span>↑</span>
                    <span>↓</span>
                  </div>
                </div>

                <div className="lp-app-body">
                  <div>
                    <h2
                      style={{
                        fontSize: 20,
                        fontWeight: 500,
                        lineHeight: '27px',
                        letterSpacing: '-0.24px',
                        color: 'var(--lp-fg-lead)',
                      }}
                    >
                      Instalasi instan &amp; arsitektur terisolasi
                    </h2>

                    <p
                      style={{
                        marginTop: 10,
                        fontSize: 14,
                        lineHeight: '22px',
                        color: 'var(--lp-fg-muted)',
                        maxWidth: 540,
                      }}
                    >
                      Jalankan ruang kerja penuh menggunakan{' '}
                      <code
                        style={{
                          padding: '2px 6px',
                          borderRadius: 5,
                          background: 'rgba(255,255,255,0.06)',
                          color: 'var(--lp-fg-lead)',
                          fontFamily: 'var(--lp-mono)',
                          fontSize: 12.5,
                        }}
                      >
                        npm run dev
                      </code>{' '}
                      dengan bundel awal ~14.6 kB gzip dan pemisahan tegas antara{' '}
                      <code
                        style={{
                          padding: '2px 6px',
                          borderRadius: 5,
                          background: 'rgba(255,255,255,0.06)',
                          color: 'var(--lp-fg-lead)',
                          fontFamily: 'var(--lp-mono)',
                          fontSize: 12.5,
                        }}
                      >
                        landing.css
                      </code>{' '}
                      serta stylesheet Admin Template.
                    </p>

                    {/* Copyable Clone Command Bar */}
                    <div
                      style={{
                        marginTop: 18,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                        padding: '9px 12px',
                        borderRadius: 8,
                        border: '1px solid var(--lp-border)',
                        background: '#090a0c',
                        maxWidth: 540,
                      }}
                    >
                      <code
                        style={{
                          fontFamily: 'var(--lp-mono)',
                          fontSize: 12,
                          color: 'var(--lp-fg-lead)',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        $ {LUMINA_CLONE_CMD}
                      </code>
                      <button
                        type="button"
                        onClick={() => onCopyText('hero-clone', LUMINA_CLONE_CMD)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          height: 26,
                          padding: '0 9px',
                          borderRadius: 6,
                          border: '1px solid var(--lp-border-strong)',
                          background: '#141518',
                          color: 'var(--lp-fg)',
                          fontSize: 11.5,
                          flexShrink: 0,
                        }}
                      >
                        {isCloneCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5" style={{ color: 'var(--lp-green)' }} />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    </div>

                    <h3
                      style={{
                        marginTop: 28,
                        fontSize: 15,
                        fontWeight: 500,
                        color: 'var(--lp-fg-lead)',
                      }}
                    >
                      Activity
                    </h3>

                    <div
                      style={{
                        marginTop: 14,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 12,
                        fontSize: 13,
                        color: 'var(--lp-fg-muted)',
                      }}
                    >
                      <div>
                        <span style={{ color: 'var(--lp-fg-lead)' }}>Lumina Engine</span> mengaktifkan 21 modul operasional &amp; kontrol akses · baru saja
                      </div>
                      <div>
                        <span style={{ color: 'var(--lp-fg-lead)' }}>Vite 8 Rolldown</span> memisahkan chunk{' '}
                        <span style={{ color: 'var(--lp-fg)' }}>LandingPage.css</span> dan{' '}
                        <span style={{ color: 'var(--lp-fg)' }}>index.css</span> · terverifikasi
                      </div>
                      <div
                        style={{
                          padding: '10px 12px',
                          borderRadius: 8,
                          border: '1px solid var(--lp-border)',
                          background: '#0a0b0d',
                          maxWidth: 480,
                        }}
                      >
                        <div style={{ color: 'var(--lp-fg)', fontWeight: 500 }}>
                          @engineer siap menguji ruang kerja interaktif?
                        </div>
                        <div style={{ marginTop: 4, color: 'var(--lp-fg-muted)' }}>
                          Klik tombol Live Demo di kanan atas atau pilih modul mana pun di sidebar kiri.
                        </div>
                      </div>
                      <div>
                        <span style={{ color: 'var(--lp-amber)' }}>◐</span> Status dipindahkan dari{' '}
                        <span style={{ color: 'var(--lp-fg-lead)' }}>Setup</span> ke{' '}
                        <span style={{ color: 'var(--lp-fg-lead)' }}>Production Ready</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ fontSize: 12.5, color: 'var(--lp-fg-muted)' }}>
                    <div style={{ marginBottom: 8 }}>Architecture</div>
                    <div style={{ color: 'var(--lp-fg-lead)', fontWeight: 500 }}>
                      Clean Code · DDD · SOLID
                    </div>
                    <div style={{ marginTop: 16, marginBottom: 8 }}>Entry Bundle</div>
                    <div style={{ color: 'var(--lp-green)', fontFamily: 'var(--lp-mono)' }}>
                      ~14.6 kB gzip
                    </div>
                  </div>
                </div>

                {/* Floating Bottom-Right Agent / Live Demo Window (matches slice_00 & slice_01) */}
                <div className="lp-floating-agent">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: 12.5,
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                      <LuminaLogo size={16} className="rounded-full" />
                      <span style={{ fontWeight: 500, color: 'var(--lp-fg)' }}>Lumina</span>
                      <span
                        style={{
                          padding: '1px 6px',
                          borderRadius: 4,
                          background: 'rgba(255,255,255,0.07)',
                          color: 'var(--lp-fg-muted)',
                          fontSize: 11,
                        }}
                      >
                        Live Preview
                      </span>
                    </span>
                    <span style={{ color: 'var(--lp-fg-muted)', letterSpacing: 6 }}>- ↗ ×</span>
                  </div>

                  <div
                    style={{
                      marginTop: 12,
                      padding: '10px 12px',
                      borderRadius: 8,
                      background: '#16181c',
                      fontSize: 12.5,
                      color: 'var(--lp-fg)',
                      lineHeight: 1.45,
                    }}
                  >
                    Buka langsung ruang kerja 3-panel, Kanban drag-and-drop, atau TanStack DataGrid v9
                  </div>

                  <div
                    style={{
                      marginTop: 10,
                      textAlign: 'right',
                      fontSize: 11.5,
                      color: 'var(--lp-fg-muted)',
                    }}
                  >
                    ◐ 21 rute interaktif terhubung ke #/demo
                  </div>

                  <div
                    style={{
                      marginTop: 10,
                      padding: '10px 12px',
                      borderRadius: 8,
                      border: '1px solid var(--lp-border)',
                      background: '#0c0d10',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                    }}
                  >
                    <div style={{ fontSize: 12 }}>
                      <div>
                        <span style={{ color: 'var(--lp-fg)' }}>Separated</span>{' '}
                        <span style={{ color: 'var(--lp-fg-muted)' }}>2 CSS files</span>{' '}
                        <span style={{ color: 'var(--lp-green)', fontFamily: 'var(--lp-mono)' }}>
                          +3.7kB
                        </span>{' '}
                        <span style={{ color: 'var(--lp-red)', fontFamily: 'var(--lp-mono)' }}>
                          -0 bleed
                        </span>
                      </div>
                      <div
                        style={{
                          marginTop: 3,
                          fontSize: 11,
                          fontFamily: 'var(--lp-mono)',
                          color: 'var(--lp-fg-muted)',
                        }}
                      >
                        LandingPage.css · index.css
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onLaunchDemo('dashboard-v1')}
                      style={{
                        height: 28,
                        padding: '0 10px',
                        borderRadius: 6,
                        border: '1px solid var(--lp-border-strong)',
                        background: '#191b20',
                        color: 'var(--lp-fg)',
                        fontSize: 12,
                        fontWeight: 500,
                        flexShrink: 0,
                      }}
                    >
                      Preview ↗
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Tech Stack Wordmarks + Split-Tone 48px Statement + FIG 0.1-0.3 */}
      <section id="architecture" className="lp-logos-sec">
        <div className="lp-wrap">
          <div className="lp-wordmark-row" aria-label="Teknologi inti Lumina">
            <span className="lp-wordmark">React 19</span>
            <span className="lp-wordmark">▲ Vite 8</span>
            <span className="lp-wordmark">TypeScript 7</span>
            <span className="lp-wordmark">Tailwind v4</span>
            <span className="lp-wordmark">◈ TanStack v9</span>
            <span className="lp-wordmark">Recharts</span>
            <span className="lp-wordmark">Motion ↗</span>
          </div>

          <p className="lp-logos-caption">
            DITENAGAI EKOSISTEM REKAYASA FRONTEND MODERN KELAS PRODUKSI
          </p>

          <h2 className="lp-statement-h2">
            <strong>Standar baru antarmuka operasional.</strong> Dibangun dari nol
            dengan disiplin Clean Code, DDD, dan SOLID, Lumina mengubah panel
            internal yang kaku menjadi ruang kerja tenang secepat aplikasi desktop.
          </h2>
        </div>
      </section>

      <section className="lp-fig-band" aria-label="Tiga pilar rekayasa Lumina">
        <div className="lp-wrap">
          <div className="lp-fig-grid">
            <div className="lp-fig-col">
              <span className="lp-fig-tag">FIG 0.1</span>
              <div className="lp-fig-art">
                <IsometricFigure index={1} />
              </div>
              <div>
                <h3 className="lp-fig-title">Isolasi domain &amp; CSS murni</h3>
                <p className="lp-fig-desc">
                  Halaman publik dan konsol utama memiliki bounded context serta berkas CSS mandiri tanpa kebocoran gaya.
                </p>
              </div>
            </div>

            <div className="lp-fig-col">
              <span className="lp-fig-tag">FIG 0.2</span>
              <div className="lp-fig-art">
                <IsometricFigure index={2} />
              </div>
              <div>
                <h3 className="lp-fig-title">Arsitektur Clean Code &amp; SOLID</h3>
                <p className="lp-fig-desc">
                  Setiap state context, data katalog, dan primitif UI memiliki batas tanggung jawab tunggal yang mudah dirawat.
                </p>
              </div>
            </div>

            <div className="lp-fig-col">
              <span className="lp-fig-tag">FIG 0.3</span>
              <div className="lp-fig-art">
                <IsometricFigure index={3} />
              </div>
              <div>
                <h3 className="lp-fig-title">Kecepatan tanpa kompromi</h3>
                <p className="lp-fig-desc">
                  Bundel awal ~14.6 kB gzip dan pemanasan rute saat idle membuat perpindahan antar-modul terasa seketika.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

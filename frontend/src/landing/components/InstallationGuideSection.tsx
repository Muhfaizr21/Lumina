import { ArrowRight, Check, Copy, PaperPlaneRight } from '@phosphor-icons/react';
import type { RouteId } from '../../types/navigation';
import {
  INSTALL_THREAD_STEPS,
  LUMINA_QUICKSTART_CMD,
} from '../data/landing.catalog';

interface InstallationGuideSectionProps {
  copiedKey: string | null;
  onCopyText: (key: string, text: string) => void;
  onLaunchDemo: (routeId: RouteId) => void;
}

const BOARD_COLS = [
  {
    header: '○ Todo  12',
    cards: [
      { id: 'LUM-101', title: 'Clone repositori & cek Node v20+', tags: ['CLI', 'Setup'], route: 'docs' as RouteId },
      { id: 'LUM-104', title: 'Sesuaikan menu di navigation.config.ts', tags: ['OCP'], route: 'multi-level-1' as RouteId },
      { id: 'LUM-109', title: 'Konfigurasi variabel tema Light & Dark', tags: ['CSS Token'], route: 'ui-elements' as RouteId },
    ],
  },
  {
    header: '◐ In Progress  3',
    cards: [
      { id: 'LUM-204', title: 'Jalankan npm run dev pada port 5173', tags: ['Vite 8 HMR'], route: 'dashboard-v1' as RouteId },
      { id: 'LUM-208', title: 'Hubungkan endpoint API ke DataTable v9', tags: ['TanStack'], route: 'tables' as RouteId },
      { id: 'LUM-215', title: 'Validasi matriks izin peran RBAC', tags: ['Security'], route: 'rbac' as RouteId },
    ],
  },
  {
    header: '● Done  21',
    cards: [
      { id: 'LUM-301', title: 'Pisahkan chunk LandingPage.css & index.css', tags: ['DDD'], route: 'layout-options' as RouteId },
      { id: 'LUM-309', title: 'Audit rasio kontras WCAG AA penuh', tags: ['Verified'], route: 'charts' as RouteId },
    ],
  },
];

/**
 * Pillar 1 (1:1 match to Linear's "Intake and integrations" section in user's screenshot!):
 * 2-col header + foreground Thread/CLI card overlapping wide dark Kanban board + Features sub-grid.
 */
export function InstallationGuideSection({
  copiedKey,
  onCopyText,
  onLaunchDemo,
}: InstallationGuideSectionProps) {
  return (
    <section id="install" className="lp-pillar-sec">
      <div className="lp-wrap">
        <div className="lp-pillar-head">
          <h2 className="lp-pillar-h2">
            Siap produksi
            <br />
            dalam tiga perintah
          </h2>

          <div>
            <p className="lp-pillar-lead">
              Dari repositori kosong ke ruang kerja penuh hanya dalam hitungan
              detik. Konfigurasi Vite 8, Tailwind v4, dan pemisahan bundel telah
              diselaraskan agar tim Anda langsung fokus membangun fitur inti.
            </p>
            <button
              type="button"
              onClick={() => onLaunchDemo('docs')}
              className="lp-learn-link"
            >
              <span>Pelajari panduan arsitektur</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Overlapping Foreground CLI Thread Card + Background Kanban Board */}
        <div className="lp-stage-overlap">
          <div className="lp-thread-card">
            <div
              style={{
                padding: '13px 16px',
                borderBottom: '1px solid var(--lp-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: 13,
              }}
            >
              <span>
                <span style={{ color: 'var(--lp-fg-muted)', marginRight: 6 }}>#</span>
                <strong style={{ fontWeight: 500, color: 'var(--lp-fg)' }}>Terminal</strong>{' '}
                <span style={{ color: 'var(--lp-fg-muted)' }}>#quickstart-v5</span>
              </span>
              <button
                type="button"
                onClick={() => onCopyText('all-cli', LUMINA_QUICKSTART_CMD)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--lp-fg-muted)',
                  fontSize: 12,
                }}
              >
                {copiedKey === 'all-cli' ? '✓ Disalin semua' : 'Salin semua'}
              </button>
            </div>

            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
              {INSTALL_THREAD_STEPS.map((step, i) => {
                const isCopied = copiedKey === step.id;
                return (
                  <div key={step.id} style={{ display: 'flex', gap: 11 }}>
                    <span
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: 6,
                        background: '#191b20',
                        border: '1px solid var(--lp-border)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'var(--lp-mono)',
                        fontSize: 11,
                        color: 'var(--lp-fg-lead)',
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                    >
                      0{i + 1}
                    </span>

                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5 }}>
                        <strong style={{ color: 'var(--lp-fg)', fontWeight: 500 }}>
                          {step.author}
                        </strong>
                        <span style={{ color: 'var(--lp-fg-muted)', fontSize: 11.5 }}>
                          {step.timestamp} · {step.roleBadge}
                        </span>
                      </div>

                      <p style={{ marginTop: 3, fontSize: 12.5, color: 'var(--lp-fg-muted)', lineHeight: 1.45 }}>
                        {step.explanation}
                      </p>

                      <div
                        style={{
                          marginTop: 6,
                          padding: '7px 10px',
                          borderRadius: 7,
                          border: '1px solid var(--lp-border)',
                          background: '#08090a',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                        }}
                      >
                        <code
                          style={{
                            fontFamily: 'var(--lp-mono)',
                            fontSize: 11,
                            lineHeight: 1.5,
                            color: 'var(--lp-fg-lead)',
                            whiteSpace: 'pre-wrap',
                            wordBreak: 'break-all',
                          }}
                        >
                          {step.command}
                        </code>

                        <button
                          type="button"
                          onClick={() => onCopyText(step.id, step.command)}
                          aria-label={`Salin perintah ${step.author}`}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            color: isCopied ? 'var(--lp-green)' : 'var(--lp-fg-muted)',
                            display: 'inline-flex',
                            padding: 4,
                            flexShrink: 0,
                          }}
                        >
                          {isCopied ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Bottom Composer Prompt matching @Linear create issues and assign to me */}
              <div
                style={{
                  marginTop: 4,
                  padding: '10px 12px',
                  borderRadius: 9,
                  border: '1px solid var(--lp-border-strong)',
                  background: '#121317',
                }}
              >
                <div style={{ fontSize: 12.5 }}>
                  <span
                    style={{
                      padding: '2px 5px',
                      borderRadius: 4,
                      background: 'rgba(94, 106, 210, 0.22)',
                      color: '#9eb0ff',
                      marginRight: 6,
                    }}
                  >
                    @Lumina
                  </span>
                  <span style={{ color: 'var(--lp-fg)' }}>
                    jalankan live demo &amp; buka workspace utama
                  </span>
                </div>

                <div
                  style={{
                    marginTop: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ fontSize: 12, color: 'var(--lp-fg-muted)', letterSpacing: 6 }}>
                    + Aa @ ⌘
                  </span>
                  <button
                    type="button"
                    onClick={() => onLaunchDemo('dashboard-v1')}
                    aria-label="Jalankan Live Demo sekarang"
                    style={{
                      height: 26,
                      padding: '0 10px',
                      borderRadius: 6,
                      border: 'none',
                      background: 'var(--lp-indigo)',
                      color: '#ffffff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      fontSize: 11.5,
                      fontWeight: 500,
                    }}
                  >
                    <PaperPlaneRight weight="fill" className="h-3 w-3" />
                    <span>Run</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Background Overlapping Dark Issue Board */}
          <div className="lp-bg-board lp-stage-fade-mask">
            {BOARD_COLS.map((col) => (
              <div key={col.header} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 12,
                    color: 'var(--lp-fg-lead)',
                    padding: '2px 4px',
                  }}
                >
                  <span>{col.header}</span>
                  <span style={{ color: 'var(--lp-fg-muted)' }}>+ ···</span>
                </div>

                {col.cards.map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => onLaunchDemo(card.route)}
                    style={{
                      textAlign: 'left',
                      padding: '13px',
                      borderRadius: 9,
                      border: '1px solid var(--lp-border)',
                      background: '#0f1013',
                      color: 'var(--lp-fg)',
                    }}
                  >
                    <div
                      style={{
                        fontSize: 11,
                        fontFamily: 'var(--lp-mono)',
                        color: 'var(--lp-fg-muted)',
                      }}
                    >
                      {card.id}
                    </div>
                    <div style={{ marginTop: 4, fontSize: 13, fontWeight: 400, color: 'var(--lp-fg-lead)' }}>
                      {card.title}
                    </div>
                    <div style={{ marginTop: 10, display: 'flex', gap: 6 }}>
                      {card.tags.map((t, idx) => (
                        <span
                          key={t}
                          style={{
                            padding: '2px 7px',
                            borderRadius: 9999,
                            border: '1px solid var(--lp-border)',
                            fontSize: 11,
                            color: 'var(--lp-fg-muted)',
                          }}
                        >
                          <span style={{ color: idx === 0 ? 'var(--lp-red)' : 'var(--lp-indigo)', marginRight: 4 }}>
                            ●
                          </span>
                          {t}
                        </span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Linear Sub-Features Row */}
        <div className="lp-subfeatures">
          <div className="lp-subfeatures-label">Tahapan Setup</div>
          <div className="lp-subfeatures-cols">
            <div className="lp-subfeatures-col">
              <button
                type="button"
                onClick={() => onCopyText('cli-1', INSTALL_THREAD_STEPS[0].command)}
                className="lp-plus-link"
              >
                <span>Clone Repository</span>
                <span className="lp-plus">+</span>
              </button>
              <button
                type="button"
                onClick={() => onCopyText('cli-2', INSTALL_THREAD_STEPS[1].command)}
                className="lp-plus-link"
              >
                <span>Vite 8 Dev Server</span>
                <span className="lp-plus">+</span>
              </button>
            </div>

            <div className="lp-subfeatures-col">
              <button
                type="button"
                onClick={() => onLaunchDemo('multi-level-1')}
                className="lp-plus-link"
              >
                <span>Declarative Route Config</span>
                <span className="lp-plus">+</span>
              </button>
              <button
                type="button"
                onClick={() => onCopyText('cli-3', INSTALL_THREAD_STEPS[2].command)}
                className="lp-plus-link"
              >
                <span>Production Split Build</span>
                <span className="lp-plus">+</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

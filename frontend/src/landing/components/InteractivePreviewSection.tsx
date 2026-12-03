import { ArrowRight } from '@phosphor-icons/react';
import type { RouteId } from '../../types/navigation';

interface InteractivePreviewSectionProps {
  onLaunchDemo: (routeId: RouteId) => void;
}

const SCATTER_CLUSTERS = [
  { cx: 110, label: 'Okt 2026', spread: [-8, 5, -3, 9, -6, 2, 7, -10, 4, -2, 8, -5, 1, 6, -4] },
  { cx: 250, label: 'Nov 2026', spread: [-5, 7, -9, 3, 6, -2, 10, -7, 1, 4, -6, 8, -3, 2, -1] },
  { cx: 390, label: 'Des 2026', spread: [-7, 4, -2, 8, -5, 3, 9, -8, 2, -4, 6, -1, 5, -6, 3] },
  { cx: 520, label: 'Jan 2027', spread: [-4, 6, -8, 2, 5, -3, 7, -5, 1, 4, -2, 6, -4, 3, 0] },
];

/**
 * Pillar 2 (1:1 match to Linear's "Planning and monitoring" section in slice_04 & slice_05):
 * 2-col header + dark Roadmap grid overlapped on the right by cyan dot-cluster Telemetry card + Sub-grid.
 */
export function InteractivePreviewSection({
  onLaunchDemo,
}: InteractivePreviewSectionProps) {
  return (
    <section id="analytics" className="lp-pillar-sec">
      <div className="lp-wrap">
        <div className="lp-pillar-head">
          <h2 className="lp-pillar-h2">
            Visibilitas penuh
            <br />
            atas metrik dan siklus
          </h2>

          <div>
            <p className="lp-pillar-lead">
              Baca kesehatan operasional dalam sekali pandang. Pantau kapasitas
              sprint, sebaran latensi layanan, serta konversi bisnis melalui
              visualisasi presisi dan empat mode tata letak adaptif.
            </p>
            <button
              type="button"
              onClick={() => onLaunchDemo('dashboard-v2')}
              className="lp-learn-link"
            >
              <span>Uji coba Telemetry Console</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Left Roadmap Timeline + Right Overlapping Cyan Scatter Card */}
        <div
          style={{
            marginTop: 64,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: 0,
            alignItems: 'end',
          }}
        >
          {/* Left Timeline Grid */}
          <div
            onClick={() => onLaunchDemo('dashboard-v1')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onLaunchDemo('dashboard-v1');
            }}
            style={{
              padding: '24px',
              borderRadius: '12px 0 0 12px',
              border: '1px solid var(--lp-border)',
              background: '#090a0c',
              minHeight: 370,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                borderBottom: '1px solid var(--lp-border)',
                paddingBottom: 10,
                fontFamily: 'var(--lp-mono)',
                fontSize: 11,
                color: 'var(--lp-fg-muted)',
              }}
            >
              <span>SPRINT 12</span>
              <span>SPRINT 13</span>
              <span>SPRINT 14</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 28, marginBlock: 24 }}>
              <div>
                <div style={{ fontSize: 12.5, color: 'var(--lp-fg-lead)', marginBottom: 8 }}>
                  <span style={{ color: 'var(--lp-cyan)', marginRight: 6 }}>❖</span>
                  Workspace 3-Pane &amp; Cycle Capacity 240h
                </div>
                <div
                  style={{
                    height: 26,
                    width: '78%',
                    borderRadius: 6,
                    border: '1px solid var(--lp-border-strong)',
                    background: '#111317',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 10px',
                    fontSize: 11,
                    color: 'var(--lp-fg-muted)',
                  }}
                >
                  <span>50% Logged</span>
                  <span>◆</span>
                  <span>30% Planned</span>
                </div>
              </div>

              <div style={{ marginLeft: '18%' }}>
                <div style={{ fontSize: 12.5, color: 'var(--lp-fg-lead)', marginBottom: 8 }}>
                  <span style={{ color: 'var(--lp-green)', marginRight: 6 }}>▣</span>
                  Recharts Telemetry &amp; Donut Breakdown
                </div>
                <div
                  style={{
                    height: 26,
                    width: '86%',
                    borderRadius: 6,
                    border: '1px solid var(--lp-border-strong)',
                    background: '#111317',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 10px',
                    fontSize: 11,
                    color: 'var(--lp-fg-muted)',
                  }}
                >
                  <span>p50 / p95</span>
                  <span>◆</span>
                  <span>Apdex 0.98</span>
                </div>
              </div>

              <div>
                <div style={{ fontSize: 12.5, color: 'var(--lp-fg-muted)', marginBottom: 8 }}>
                  <span style={{ color: 'var(--lp-amber)', marginRight: 6 }}>◈</span>
                  4 Layout Presets (Default · Mini · Top-Nav · Boxed)
                </div>
                <div
                  style={{
                    height: 26,
                    width: '68%',
                    borderRadius: 6,
                    border: '1px solid var(--lp-border)',
                    background: '#0d0e11',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 10px',
                    fontSize: 11,
                    color: 'var(--lp-fg-muted)',
                  }}
                >
                  <span>localStorage</span>
                  <span>◆</span>
                  <span>Zero CLS</span>
                </div>
              </div>
            </div>

            <div style={{ fontSize: 12, color: 'var(--lp-fg-muted)' }}>
              Klik panel untuk menguji langsung Workspace v1 →
            </div>
          </div>

          {/* Right Overlapping Telemetry Scatter Plot Card */}
          <div
            onClick={() => onLaunchDemo('charts')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onLaunchDemo('charts');
            }}
            style={{
              padding: '24px',
              borderRadius: 14,
              border: '1px solid rgba(255,255,255,0.11)',
              background: '#0d0e11',
              boxShadow: '-24px 20px 60px rgba(0,0,0,0.85)',
              minHeight: 410,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--lp-fg-lead)' }}>
                Response latency &amp; throughput distribution
              </span>
              <span style={{ fontSize: 12, color: 'var(--lp-fg-muted)' }}>Charts Suite ↗</span>
            </div>

            <svg
              viewBox="0 0 600 260"
              style={{ width: '100%', height: 260, display: 'block', marginTop: 12 }}
              role="img"
              aria-label="Distribusi telemetri bulanan Lumina"
            >
              {[50, 105, 160, 215].map((y) => (
                <line
                  key={y}
                  x1="20"
                  y1={y}
                  x2="580"
                  y2={y}
                  stroke="rgba(255,255,255,0.05)"
                  strokeDasharray="2 3"
                />
              ))}
              {/* Step baseline curves matching Linear slice_05 */}
              <path
                d="M 20 82 L 165 82 L 185 64 L 330 64 L 350 86 L 580 86"
                fill="none"
                stroke="rgba(235, 87, 87, 0.38)"
                strokeWidth="1.2"
              />
              <path
                d="M 20 132 L 165 132 L 185 148 L 330 148 L 350 138 L 580 138"
                fill="none"
                stroke="rgba(242, 201, 76, 0.28)"
                strokeWidth="1.2"
              />
              {SCATTER_CLUSTERS.map((cluster, cIdx) => (
                <g key={cluster.label}>
                  {cluster.spread.map((dx, pIdx) => {
                    const cy = 44 + pIdx * 11.5 + ((cIdx * 7 + pIdx * 3) % 9);
                    const alpha = cIdx === 3 ? 0.35 : 0.82;
                    return (
                      <circle
                        key={`${cluster.label}-${pIdx}`}
                        cx={cluster.cx + dx * 1.4}
                        cy={cy}
                        r="3.1"
                        fill={`rgba(38, 181, 206, ${alpha})`}
                      />
                    );
                  })}
                  <text
                    x={cluster.cx}
                    y="246"
                    textAnchor="middle"
                    fill="#8e95a2"
                    fontSize="11"
                  >
                    {cluster.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Sub-Features Row */}
        <div className="lp-subfeatures">
          <div className="lp-subfeatures-label">Modul Analitik</div>
          <div className="lp-subfeatures-cols">
            <div className="lp-subfeatures-col">
              <button type="button" onClick={() => onLaunchDemo('dashboard-v1')} className="lp-plus-link">
                <span>Workspace v1</span>
                <span className="lp-plus">+</span>
              </button>
              <button type="button" onClick={() => onLaunchDemo('dashboard-v2')} className="lp-plus-link">
                <span>Analytics v2</span>
                <span className="lp-plus">+</span>
              </button>
              <button type="button" onClick={() => onLaunchDemo('dashboard-v3')} className="lp-plus-link">
                <span>Commerce v3</span>
                <span className="lp-plus">+</span>
              </button>
            </div>

            <div className="lp-subfeatures-col">
              <button type="button" onClick={() => onLaunchDemo('charts')} className="lp-plus-link">
                <span>Recharts Suite</span>
                <span className="lp-plus">+</span>
              </button>
              <button type="button" onClick={() => onLaunchDemo('widgets')} className="lp-plus-link">
                <span>Interactive Widgets</span>
                <span className="lp-plus">+</span>
              </button>
              <button type="button" onClick={() => onLaunchDemo('layout-options')} className="lp-plus-link">
                <span>4 Layout Options</span>
                <span className="lp-plus">+</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

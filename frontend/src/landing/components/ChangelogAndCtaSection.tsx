import { ArrowRight } from '@phosphor-icons/react';
import { LuminaLogo } from '../../components/layout/LuminaLogo';
import type { RouteId } from '../../types/navigation';
import {
  CHANGELOG_NODES,
  LUMINA_REPO_URL,
} from '../data/landing.catalog';

interface ChangelogAndCtaSectionProps {
  onLaunchDemo: (routeId?: RouteId) => void;
}

/**
 * Sections 7 & 8 (1:1 match to Linear's Changelog 4-node horizontal timeline +
 * Asymmetric Ice-Lavender & Chartreuse-Lime Architectural Cards + 72px Centered Closing CTA).
 */
export function ChangelogAndCtaSection({
  onLaunchDemo,
}: ChangelogAndCtaSectionProps) {
  return (
    <>
      <section id="changelog" className="lp-changelog-sec">
        <div className="lp-wrap">
          <h2 className="lp-pillar-h2">Changelog</h2>

          {/* 4-Column Horizontal Dot Timeline */}
          <div className="lp-timeline-track">
            {CHANGELOG_NODES.map((node) => (
              <article key={node.id}>
                <div className="lp-timeline-node-row" aria-hidden="true">
                  <span
                    className="lp-timeline-dot"
                    data-latest={node.latest ? 'true' : 'false'}
                  />
                  <span className="lp-timeline-line" />
                </div>

                <button
                  type="button"
                  onClick={() => onLaunchDemo(node.targetRoute)}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    padding: 0,
                    textAlign: 'left',
                    color: 'inherit',
                  }}
                >
                  <h3
                    style={{
                      fontSize: 15,
                      fontWeight: 500,
                      color: 'var(--lp-fg)',
                    }}
                  >
                    {node.title}
                  </h3>
                  <p
                    style={{
                      marginTop: 8,
                      fontSize: 14,
                      lineHeight: '22px',
                      color: 'var(--lp-fg-muted)',
                    }}
                  >
                    {node.summary}
                  </p>
                  <div
                    style={{
                      marginTop: 16,
                      fontFamily: 'var(--lp-mono)',
                      fontSize: 11,
                      letterSpacing: '0.05em',
                      color: 'var(--lp-fg-muted)',
                    }}
                  >
                    {node.dateLabel}
                  </div>
                </button>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onLaunchDemo('dashboard-v1')}
            className="lp-learn-link"
            style={{ marginTop: 44 }}
          >
            <span>Lihat seluruh modul aktif</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {/* Iconic Asymmetric 2-Card Showcase (Ice-Lavender + Chartreuse-Lime from slice_09 & slice_10) */}
          <div className="lp-editorial-pair">
            <div className="lp-editorial-ice">
              <p className="lp-editorial-quote">
                &ldquo;21 modul operasional kelas produk modern dalam bundel awal
                ~14.6 kB gzip. Cepat saat dimuat, tenang saat digunakan.&rdquo;
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <LuminaLogo size={36} className="rounded-full" />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#08090a' }}>
                    Lumina Precision Engine v5.0
                  </div>
                  <div style={{ fontSize: 13, color: '#3b4252' }}>
                    Obsidian &amp; Alabaster Surface · TanStack v9 · Recharts
                  </div>
                </div>
              </div>
            </div>

            <div className="lp-editorial-lime">
              <p className="lp-editorial-quote">
                &ldquo;Arsitektur DDD murni dengan isolasi penuh antara Landing
                CSS dan Workspace CSS.&rdquo;
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 9999,
                    background: '#08090a',
                    color: '#daf828',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: 14,
                  }}
                  aria-hidden="true"
                >
                  ▲
                </span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#08090a' }}>
                    Clean Code &amp; SOLID
                  </div>
                  <div style={{ fontSize: 13, color: '#2f3605' }}>
                    LandingPage.css · index.css
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 28,
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <p style={{ fontSize: 15, color: 'var(--lp-fg-muted)' }}>
              Lumina mencakup <strong style={{ color: 'var(--lp-fg)', fontWeight: 500 }}>21 rute interaktif</strong>.
              Mulai dari analitik real-time hingga pengelolaan RBAC enterprise.
            </p>

            <button
              type="button"
              onClick={() => onLaunchDemo('dashboard-v1')}
              className="lp-hero-newlink"
            >
              <span>Buka Live Demo</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 8: Centered 72px Closing CTA (matches slice_10 & slice_11 1:1) */}
      <section className="lp-closing-sec" aria-label="Mulai gunakan Lumina">
        <div className="lp-wrap">
          <h2 className="lp-closing-h2">
            Fondasi kelas dunia.
            <br />
            Siap Anda bangun hari ini.
          </h2>

          <div className="lp-closing-actions">
            <button
              type="button"
              onClick={() => onLaunchDemo('dashboard-v1')}
              className="lp-pill-cta lp-pill-cta-lg"
            >
              Coba Live Demo
            </button>

            <a
              href={LUMINA_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="lp-pill-dark-lg"
            >
              Ambil Kode di GitHub
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

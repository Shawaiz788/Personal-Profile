import React, { useMemo } from 'react';
import { FiDownload, FiGithub, FiLinkedin, FiMail, FiExternalLink, FiArrowRight } from 'react-icons/fi';
import { flagshipProjects, otherProjects } from '../data/projects';

/**
 * QuickView — condensed, single-screen recruiter mode.
 *
 * The cinematic 12-chapter story is the main event, but a recruiter
 * scanning dozens of portfolios in a lunch break won't scroll it — and
 * won't file down its narrative into a stack ranking. This is the other
 * side of that trade: everything a hiring manager actually needs (stack,
 * flagship work, contact, CV) on one dense, skimmable page, reusing the
 * same project data as the full story so the two never drift apart.
 */
const QuickView = ({ onSwitchToStory }) => {
  const stack = useMemo(() => {
    const all = [...flagshipProjects, ...otherProjects].flatMap((p) => p.tech || []);
    return [...new Set(all)];
  }, []);

  return (
    <div className="quickview-root">
      <div className="qv-container">
        {/* ── Header ── */}
        <header className="qv-header">
          <div className="qv-header-text">
            <div className="qv-eyebrow font-mono">MOBILE &amp; SOFTWARE ENGINEER · LAHORE, PK</div>
            <h1 className="qv-name font-display">Shawaiz Ali Rehman</h1>
            <p className="qv-tagline">
              I build mobile apps, AI systems, and low-level software — from
              React Native marketplaces to x86 Assembly. This is the short
              version;{' '}
              <button type="button" className="qv-inline-link" onClick={onSwitchToStory}>
                the full story <FiArrowRight />
              </button>{' '}
              has the chapters behind it.
            </p>
          </div>

          <div className="qv-header-actions">
            <a href="/resume.pdf" download className="qv-btn qv-btn-primary font-mono">
              <FiDownload /> Resume
            </a>
            <div className="qv-social-row">
              <a href="mailto:shawaizali788@gmail.com" aria-label="Email" title="Email"><FiMail /></a>
              <a href="https://github.com/Shawaiz788" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><FiGithub /></a>
              <a href="https://www.linkedin.com/in/shawaiz-ali-rehman-52227427b/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><FiLinkedin /></a>
            </div>
          </div>
        </header>

        {/* ── Stack ── */}
        <section className="qv-section">
          <h2 className="qv-section-title font-mono">STACK</h2>
          <div className="qv-chip-row">
            {stack.map((t) => (
              <span key={t} className="qv-chip font-mono">{t}</span>
            ))}
          </div>
        </section>

        {/* ── Flagship projects ── */}
        <section className="qv-section">
          <h2 className="qv-section-title font-mono">FLAGSHIP PROJECTS</h2>
          <div className="qv-flagship-grid">
            {flagshipProjects.map((p) => (
              <div className="qv-card" key={p.id} style={{ '--accent': p.accent || '#d4a359' }}>
                <div className="qv-card-top">
                  <h3 className="qv-card-title font-heading">{p.title}</h3>
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noreferrer" className="qv-card-link" aria-label={`${p.title} repository`}>
                      <FiExternalLink />
                    </a>
                  )}
                </div>
                <div className="qv-card-tagline font-mono">{p.tagline}</div>
                <p className="qv-card-desc">{p.desc}</p>
                <div className="qv-chip-row">
                  {(p.tech || []).map((t) => (
                    <span key={t} className="qv-chip qv-chip-sm font-mono">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Other projects — compact list ── */}
        <section className="qv-section">
          <h2 className="qv-section-title font-mono">OTHER PROJECTS</h2>
          <div className="qv-list">
            {otherProjects.map((p) => (
              <div className="qv-list-row" key={p.id}>
                <div className="qv-list-main">
                  <span className="qv-list-title font-heading">{p.title}</span>
                  <span className="qv-list-category font-mono">{p.category}</span>
                </div>
                <div className="qv-list-tagline">{p.tagline}</div>
                <div className="qv-list-actions">
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noreferrer" className="qv-list-link">
                      Repo <FiExternalLink size={12} />
                    </a>
                  )}
                  {p.downloadLink && (
                    <a href={p.downloadLink} download className="qv-list-link">
                      {p.downloadLabel || 'Download'} <FiDownload size={12} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Footer CTA ── */}
        <footer className="qv-footer">
          <button type="button" className="qv-btn qv-btn-ghost font-mono" onClick={onSwitchToStory}>
            Read the Full Story <FiArrowRight />
          </button>
          <a href="mailto:shawaizali788@gmail.com" className="qv-btn qv-btn-primary font-mono">
            <FiMail /> Get in Touch
          </a>
        </footer>
      </div>

      <style>{`
        .quickview-root {
          min-height: 100vh;
          background: #080a0f;
          color: #f3f4f6;
          padding: 6.5rem 1.5rem 4rem;
        }

        .qv-container {
          max-width: 920px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }

        .qv-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 2rem;
          flex-wrap: wrap;
          border-bottom: 1px solid rgba(212, 163, 89, 0.18);
          padding-bottom: 2rem;
        }

        .qv-header-text {
          flex: 1;
          min-width: 280px;
        }

        .qv-eyebrow {
          font-size: 0.72rem;
          letter-spacing: 0.15em;
          color: rgba(212, 163, 89, 0.85);
          margin-bottom: 0.75rem;
        }

        .qv-name {
          font-size: clamp(2rem, 4vw, 2.75rem);
          margin: 0 0 1rem;
          color: #f3f4f6;
          line-height: 1.1;
        }

        .qv-tagline {
          font-size: 1rem;
          line-height: 1.6;
          color: rgba(243, 244, 246, 0.72);
          max-width: 56ch;
          margin: 0;
        }

        .qv-inline-link {
          background: none;
          border: none;
          padding: 0;
          color: #d4a359;
          font: inherit;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0.3em;
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        .qv-inline-link:hover { color: #fdf3d8; }

        .qv-header-actions {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 1rem;
        }

        .qv-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.65rem 1.25rem;
          border-radius: 8px;
          font-size: 0.8rem;
          letter-spacing: 0.05em;
          text-decoration: none;
          cursor: pointer;
          border: 1px solid transparent;
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .qv-btn-primary {
          background: #d4a359;
          color: #080a0f;
          font-weight: 700;
        }

        .qv-btn-primary:hover {
          background: #e8bc78;
        }

        .qv-btn-ghost {
          background: transparent;
          border-color: rgba(212, 163, 89, 0.35);
          color: rgba(212, 163, 89, 0.9);
        }

        .qv-btn-ghost:hover {
          border-color: #d4a359;
          background: rgba(212, 163, 89, 0.08);
        }

        .qv-social-row {
          display: flex;
          gap: 0.75rem;
        }

        .qv-social-row a {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: rgba(243, 244, 246, 0.75);
          transition: all 0.2s ease;
        }

        .qv-social-row a:hover {
          border-color: #d4a359;
          color: #d4a359;
        }

        .qv-section-title {
          font-size: 0.75rem;
          letter-spacing: 0.2em;
          color: rgba(212, 163, 89, 0.75);
          margin: 0 0 1.25rem;
        }

        .qv-chip-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .qv-chip {
          font-size: 0.72rem;
          padding: 0.35rem 0.75rem;
          border-radius: 999px;
          border: 1px solid rgba(212, 163, 89, 0.25);
          color: rgba(243, 244, 246, 0.8);
          background: rgba(212, 163, 89, 0.05);
          /* Without these, flexbox squeezes chips to fit a line instead of
             wrapping them whole, clipping their text on narrow viewports */
          white-space: nowrap;
          flex-shrink: 0;
        }

        .qv-chip-sm {
          font-size: 0.66rem;
          padding: 0.25rem 0.6rem;
        }

        .qv-flagship-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
          gap: 1.25rem;
        }

        .qv-card {
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-top: 2px solid var(--accent, #d4a359);
          border-radius: 10px;
          padding: 1.25rem;
          background: rgba(255, 255, 255, 0.02);
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .qv-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .qv-card-title {
          margin: 0;
          font-size: 1.1rem;
          color: #f3f4f6;
        }

        .qv-card-link {
          color: rgba(243, 244, 246, 0.5);
          display: flex;
        }

        .qv-card-link:hover { color: var(--accent, #d4a359); }

        .qv-card-tagline {
          font-size: 0.72rem;
          letter-spacing: 0.06em;
          color: var(--accent, #d4a359);
        }

        .qv-card-desc {
          font-size: 0.85rem;
          line-height: 1.55;
          color: rgba(243, 244, 246, 0.65);
          margin: 0;
        }

        .qv-list {
          display: flex;
          flex-direction: column;
        }

        .qv-list-row {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 0.25rem 1rem;
          padding: 0.9rem 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
          align-items: baseline;
        }

        .qv-list-main {
          display: flex;
          align-items: baseline;
          gap: 0.6rem;
          grid-column: 1 / -1;
        }

        .qv-list-title {
          font-size: 0.95rem;
          color: #f3f4f6;
        }

        .qv-list-category {
          font-size: 0.65rem;
          letter-spacing: 0.08em;
          color: rgba(212, 163, 89, 0.7);
        }

        .qv-list-tagline {
          font-size: 0.8rem;
          color: rgba(243, 244, 246, 0.55);
        }

        .qv-list-actions {
          display: flex;
          gap: 0.9rem;
          justify-self: end;
        }

        .qv-list-link {
          font-size: 0.72rem;
          display: inline-flex;
          align-items: center;
          gap: 0.3em;
          color: rgba(212, 163, 89, 0.85);
          text-decoration: none;
        }

        .qv-list-link:hover { text-decoration: underline; }

        .qv-footer {
          display: flex;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
          padding-top: 1rem;
        }

        @media (max-width: 640px) {
          .quickview-root { padding: 6rem 1rem 3rem; }
          .qv-header { flex-direction: column; }
          .qv-header-actions { align-items: flex-start; width: 100%; }
          .qv-list-row { grid-template-columns: 1fr; }
          .qv-list-actions { justify-self: start; }
        }
      `}</style>
    </div>
  );
};

export default QuickView;

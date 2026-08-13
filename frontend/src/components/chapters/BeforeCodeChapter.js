import React from 'react';
import EditorialCard from '../EditorialCard';

/**
 * Chapter 02 — BEFORE THE CODE
 * Tells the story of university exploration across web dev, data science, and other areas,
 * framed not as failure, but as discovering that computers could be another workshop.
 */
const BeforeCodeChapter = () => {
  return (
    <section className="before-code-chapter section-padding">
      <div className="container-editorial">
        <div
          className="chapter-tag font-mono"
          style={{
            color: '#d4a359',
            fontSize: '0.75rem',
            letterSpacing: '0.18em',
            marginBottom: '0.75rem',
            display: 'block',
            visibility: 'visible',
            opacity: 1
          }}
        >
          CHAPTER 02 // EXPLORATION
        </div>
        <h2
          className="chapter-headline font-display"
          style={{
            color: '#f3f4f6',
            fontSize: 'clamp(2rem, 4.5vw, 3.4rem)',
            lineHeight: 1.25,
            marginBottom: '1rem',
            display: 'block',
            visibility: 'visible',
            opacity: 1
          }}
        >
          Then I discovered computers could be&nbsp;
          <span
            className="editorial-accent-text"
            style={{
              color: '#d4a359',
              fontStyle: 'italic',
              fontFamily: "'Playfair Display', Georgia, serif"
            }}
          >
            another workshop.
          </span>
        </h2>
        <p className="chapter-sub-text font-body" style={{ color: 'rgba(209, 213, 219, 0.85)' }}>
          Early in university, I experimented across different domains of computer science, looking for the right fit.
        </p>

        <div className="exploration-sequence">
          <EditorialCard variant="standard" className="explore-step">
            <span className="step-label font-mono">01 // WEB DEVELOPMENT</span>
            <h3 className="font-heading">Building Pages</h3>
            <p className="font-body step-desc">Learned HTML, CSS, and basic scripting. Useful, but felt missing a core spark.</p>
          </EditorialCard>

          <EditorialCard variant="standard" className="explore-step">
            <span className="step-label font-mono">02 // DATA SCIENCE</span>
            <h3 className="font-heading">Analyzing Datasets</h3>
            <p className="font-body step-desc">Worked with Python and statistical models. Interesting insights, but lacked instant tangible feedback.</p>
          </EditorialCard>

          <EditorialCard variant="featured" className="explore-step active-step">
            <span className="step-label font-mono" style={{ color: 'var(--accent-gold)' }}>03 // MOBILE ENGINEERING</span>
            <h3 className="font-heading" style={{ color: 'var(--accent-gold)' }}>Software For Mobile Devices</h3>
            <p className="font-body step-desc">
              And then I took an Android Java course. Something changed immediately.
            </p>
          </EditorialCard>
        </div>
      </div>

      <style>{`
        .before-code-chapter {
          padding: 5rem 1.5rem;
          background: #080a0f;
        }

        .container-editorial {
          max-width: 900px;
          margin: 0 auto;
        }

        .chapter-tag {
          color: #d4a359;
          font-size: 0.72rem;
          letter-spacing: 0.18em;
          margin-bottom: 0.75rem;
        }

        .chapter-headline {
          font-size: clamp(2rem, 4.5vw, 3.4rem);
          line-height: 1.2;
          color: #f3f4f6;
          margin-bottom: 1rem;
        }

        .editorial-accent-text {
          color: #d4a359;
          font-style: italic;
          font-family: 'Playfair Display', Georgia, serif;
        }

        .chapter-sub-text {
          color: rgba(209, 213, 219, 0.8);
          font-size: clamp(0.9rem, 1.2vw, 1.05rem);
          max-width: 680px;
          margin-bottom: 2.5rem;
          line-height: 1.6;
        }

        .exploration-sequence {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .step-label {
          font-size: 0.72rem;
          color: rgba(156, 163, 175, 0.7);
          letter-spacing: 0.12em;
        }

        .step-desc {
          color: rgba(156, 163, 175, 0.85);
          font-size: 0.925rem;
          margin-top: 0.35rem;
          line-height: 1.5;
        }

        .active-step {
          border-color: rgba(212, 163, 89, 0.4);
          background: rgba(212, 163, 89, 0.05);
        }

        @media (max-width: 480px) {
          .chapter-headline {
            font-size: clamp(1.5rem, 7.5vw, 2.4rem);
            line-height: 1.25;
          }
          .step-desc {
            font-size: 0.875rem;
          }
        }
      `}</style>
    </section>
  );
};

export default BeforeCodeChapter;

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
        <div className="chapter-tag font-mono">CHAPTER 02 // EXPLORATION</div>
        <h2 className="chapter-headline font-display">
          Then I discovered computers could be <span className="editorial-accent-text">another workshop.</span>
        </h2>
        <p className="chapter-sub-text font-body">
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

      <style jsx>{`
        .before-code-chapter {
          padding-top: var(--section-padding-y);
          padding-bottom: var(--section-padding-y);
          background: var(--bg-dark);
        }

        .chapter-tag {
          color: var(--accent-gold);
          font-size: var(--font-size-caption);
          letter-spacing: 0.16em;
          margin-bottom: var(--space-2);
        }

        .chapter-headline {
          font-size: var(--font-size-title-1);
          line-height: var(--line-height-heading);
          margin-bottom: var(--space-4);
        }

        .chapter-sub-text {
          color: var(--text-muted);
          font-size: var(--font-size-body);
          max-width: var(--max-width-narrow);
          margin-bottom: var(--space-10);
        }

        .exploration-sequence {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .step-label {
          font-size: 0.72rem;
          color: var(--text-dim);
          letter-spacing: 0.12em;
        }

        .step-desc {
          color: var(--text-muted);
          font-size: 0.925rem;
          margin-top: var(--space-1);
        }

        .active-step {
          border-color: var(--border-accent);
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

import React from 'react';
import EditorialCard from '../EditorialCard';

/**
 * Chapter 07 — BUILDING AGAIN
 * Shows the tech expansion timeline across Java, Android, React Native, Web, AI, and Systems.
 */
const BuildingAgainChapter = () => {
  const stack = [
    { tech: 'Java & Android SDK', category: 'NATIVE MOBILE', desc: 'Core OOP, Fragments, Navigation Component, ExoPlayer, SQLite.' },
    { tech: 'React Native & Expo', category: 'CROSS-PLATFORM', desc: 'Expo SDK 54, TanStack Query, MMKV, Leaflet, VisionCamera.' },
    { tech: 'React & Next.js', category: 'FULL-STACK WEB', desc: 'Vite, Supabase, NestJS, REST APIs, PostgreSQL.' },
    { tech: 'BERT / NLP & Python', category: 'AI & HEALTHCARE', desc: 'Fine-tuned transformers, medical query pipeline.' },
    { tech: 'C++ & x86 Assembly', category: 'LOW-LEVEL SYSTEMS', desc: 'Memory management, DOS emulator games, console apps.' }
  ];

  return (
    <section className="building-again-chapter section-padding">
      <div className="container-editorial">
        <div className="chapter-tag font-mono">CHAPTER 07 // TECHNICAL EXPANSION</div>
        <h2 className="chapter-headline font-display">
          Building Again. <span className="editorial-accent-text">Broadening Scope.</span>
        </h2>
        <p className="chapter-sub-text font-body">
          At FAST, my building expanded across mobile, web, artificial intelligence, and low-level systems.
        </p>

        <div className="stack-timeline-grid">
          {stack.map((item, idx) => (
            <EditorialCard key={idx} variant="technical" className="stack-card">
              <span className="font-mono stack-cat">{item.category}</span>
              <h3 className="font-heading stack-title">{item.tech}</h3>
              <p className="font-body stack-desc">{item.desc}</p>
            </EditorialCard>
          ))}
        </div>
      </div>

      <style jsx>{`
        .building-again-chapter {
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

        .stack-timeline-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: var(--space-4);
        }

        .stack-cat {
          font-size: 0.72rem;
          color: var(--accent-blue);
          letter-spacing: 0.12em;
        }

        .stack-title {
          font-size: 1.15rem;
          margin-top: var(--space-1);
          margin-bottom: var(--space-2);
        }

        .stack-desc {
          color: var(--text-muted);
          font-size: 0.875rem;
        }

        @media (max-width: 480px) {
          .stack-timeline-grid {
            grid-template-columns: 1fr;
          }
          .chapter-headline {
            font-size: clamp(1.5rem, 7.5vw, 2.4rem);
            line-height: 1.25;
          }
        }
      `}</style>
    </section>
  );
};

export default BuildingAgainChapter;

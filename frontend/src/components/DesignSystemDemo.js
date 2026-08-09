import React, { useState, useRef } from 'react';
import ChapterIndicator from './ChapterIndicator';
import BlueprintGrid from './BlueprintGrid';
import EditorialCard from './EditorialCard';
import { gsap, prefersReducedMotion } from '../utils/gsap';

/**
 * DesignSystemDemo — Internal visual inspection playground for Stage 2.
 * Allows interactive inspection of typography, colors, spacing, components,
 * blueprint grid variants, restrained Playfair Display quotes, buttons, and motion.
 */
const DesignSystemDemo = ({ theme, toggleTheme }) => {
  const [gridVariant, setGridVariant] = useState('technical');
  const [gridOpacity] = useState(0.18);
  const [demoChapter, setDemoChapter] = useState(1);
  const [motionActive, setMotionActive] = useState(false);
  const motionBoxRef = useRef(null);

  const triggerMotionDemo = () => {
    if (!motionBoxRef.current) return;
    setMotionActive(true);

    if (prefersReducedMotion()) {
      gsap.set(motionBoxRef.current, { opacity: 1, scale: 1 });
      setTimeout(() => setMotionActive(false), 500);
      return;
    }

    gsap.timeline({
      onComplete: () => setMotionActive(false)
    })
    .to(motionBoxRef.current, { x: 80, rotation: 5, duration: 0.4, ease: 'power2.out' })
    .to(motionBoxRef.current, { x: 0, rotation: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
  };

  return (
    <div className="design-system-playground container-wide">
      {/* Top Chapter Indicator Demo */}
      <ChapterIndicator
        chapterIndex={demoChapter}
        totalChapters={12}
        chapterTitle={demoChapter === 1 ? 'THE BUILDER' : demoChapter === 5 ? 'WHEN THE DREAM COLLAPSED' : 'REAL SOFTWARE'}
        progress={demoChapter / 12}
      />

      {/* Blueprint Grid Layer */}
      <BlueprintGrid variant={gridVariant} opacity={gridOpacity} />

      <header className="demo-header container-editorial">
        <div className="tech-badge">STAGE 2 // DESIGN SYSTEM VERIFICATION PLAYGROUND</div>
        <h1 className="font-display demo-title">Design System Foundations</h1>
        <p className="font-body demo-subtitle">
          Visual inspection playground for editorial typography, color tokens, spacing scale, restrained quotes, blueprint grid variants, and motion foundation.
        </p>
        <div className="demo-controls-bar">
          <button className="btn-editorial btn-editorial-secondary" onClick={toggleTheme}>
            Toggle Mode: {theme === 'dark' ? '🌙 Dark Slate' : '☀️ Porcelain Light'}
          </button>
          <div className="control-group">
            <label className="font-mono">Grid:</label>
            <select
              value={gridVariant}
              onChange={(e) => setGridVariant(e.target.value)}
              className="demo-select font-mono"
            >
              <option value="technical">Technical (Full)</option>
              <option value="subtle">Subtle (Emotional)</option>
              <option value="none">None (Empty space)</option>
            </select>
          </div>
          <div className="control-group">
            <label className="font-mono">Chapter:</label>
            <button className="btn-editorial btn-editorial-secondary" onClick={() => setDemoChapter((c) => (c % 12) + 1)}>
              Advance (Ch. {demoChapter})
            </button>
          </div>
        </div>
      </header>

      {/* Section 1: Typography Hierarchy */}
      <section className="demo-section editorial-card container-editorial">
        <h2 className="tech-annotation">{"// 01. TYPOGRAPHY HIERARCHY"}</h2>
        <div className="type-sample-stack">
          <div>
            <span className="type-label font-mono">Display (Syne 800)</span>
            <div className="font-display" style={{ fontSize: 'var(--font-size-hero)' }}>
              I've always been a builder.
            </div>
          </div>

          <div>
            <span className="type-label font-mono">Title 1 (Outfit 700)</span>
            <div className="font-heading" style={{ fontSize: 'var(--font-size-title-1)' }}>
              01 — THE BUILDER
            </div>
          </div>

          <div>
            <span className="type-label font-mono">Restrained Editorial Accent (Playfair Display — Used Sparingly for Emotional Turning Points)</span>
            <blockquote className="editorial-quote">
              “Then the plan stopped being possible. The financial reality made the USA dream impossible.”
            </blockquote>
          </div>

          <div>
            <span className="type-label font-mono">Body (Plus Jakarta Sans 400)</span>
            <p className="font-body" style={{ fontSize: 'var(--font-size-body)', maxWidth: 'var(--max-width-narrow)' }}>
              Before I knew how to code, I already liked making things. As a child, I built hydraulic machines using syringes, pipes, and water. Eventually, I built remote-controlled airplanes that actually flew.
            </p>
          </div>

          <div>
            <span className="type-label font-mono">Technical / Code (JetBrains Mono)</span>
            <div className="tech-badge">
              <span>arch: arm64</span> | <span>stack: React Native + Android Java</span> | <span>gpa: 3.89</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Colors & Theme System */}
      <section className="demo-section editorial-card container-editorial">
        <h2 className="tech-annotation">{"// 02. COLOR PALETTE & TOKENS"}</h2>
        <div className="color-swatch-grid">
          <div className="swatch-card" style={{ background: 'var(--bg-dark)', border: '1px solid var(--border-medium)' }}>
            <span className="swatch-name font-mono">--bg-dark</span>
          </div>
          <div className="swatch-card" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-medium)' }}>
            <span className="swatch-name font-mono">--bg-surface</span>
          </div>
          <div className="swatch-card" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-medium)' }}>
            <span className="swatch-name font-mono">--bg-card</span>
          </div>
          <div className="swatch-card" style={{ background: 'var(--accent-gold)', color: '#080a0f' }}>
            <span className="swatch-name font-mono">--accent-gold</span>
          </div>
          <div className="swatch-card" style={{ background: 'var(--accent-blue)', color: '#080a0f' }}>
            <span className="swatch-name font-mono">--accent-blue</span>
          </div>
          <div className="swatch-card" style={{ background: 'var(--border-blueprint)' }}>
            <span className="swatch-name font-mono">--border-blueprint</span>
          </div>
        </div>
      </section>

      {/* Section 3: Spacing & Content Widths */}
      <section className="demo-section editorial-card container-editorial">
        <h2 className="tech-annotation">{"// 03. SPACING & LAYOUT CONTAINERS"}</h2>
        <div className="spacing-demo-stack">
          <div className="width-box narrow">
            <span className="font-mono">Narrow Container (680px) — For focused reading & narrative quotes</span>
          </div>
          <div className="width-box editorial">
            <span className="font-mono">Editorial Container (880px) — For documentary story flow</span>
          </div>
          <div className="width-box wide">
            <span className="font-mono">Wide Container (1200px) — For project case studies & grid layouts</span>
          </div>
        </div>
      </section>

      {/* Section 4: Card Variants & Editorial Buttons */}
      <section className="demo-section editorial-card container-editorial">
        <h2 className="tech-annotation">{"// 04. EDITORIAL CARDS & BUTTONS"}</h2>
        <div className="card-demo-grid">
          <EditorialCard variant="standard">
            <h3 className="font-heading">Standard Story Panel</h3>
            <p className="font-body" style={{ color: 'var(--text-muted)', margin: 'var(--space-2) 0' }}>
              Clean, restrained documentary card format replacing bouncy tilt effects.
            </p>
            <button className="btn-editorial btn-editorial-primary">Primary Action</button>
          </EditorialCard>

          <EditorialCard variant="technical">
            <div className="tech-badge">PROJECT // 01</div>
            <h3 className="font-heading" style={{ marginTop: 'var(--space-2)' }}>KaamKarwao</h3>
            <p className="font-body" style={{ color: 'var(--text-muted)', margin: 'var(--space-2) 0' }}>
              React Native gig-economy service marketplace with real-time bidding radar.
            </p>
            <button className="btn-editorial btn-editorial-secondary">View Case Study</button>
          </EditorialCard>
        </div>
      </section>

      {/* Section 5: Motion Engine & Accessibility */}
      <section className="demo-section editorial-card container-editorial">
        <h2 className="tech-annotation">{"// 05. MOTION FOUNDATION & ACCESSIBILITY"}</h2>
        <div className="motion-demo-box">
          <p className="font-body">
            Reduced Motion Status: <strong className="font-mono">{prefersReducedMotion() ? 'ACTIVE (Animations Disabled)' : 'INACTIVE (GSAP Active)'}</strong>
          </p>
          <button className="btn-editorial btn-editorial-secondary" onClick={triggerMotionDemo} style={{ marginTop: 'var(--space-3)' }}>
            Test Motion Elastic Effect
          </button>
          <div
            ref={motionBoxRef}
            className="motion-test-chip font-mono"
            style={{
              marginTop: 'var(--space-4)',
              display: 'inline-block',
              padding: 'var(--space-3) var(--space-6)',
              background: 'var(--accent-gold)',
              color: '#080a0f',
              borderRadius: '8px',
              fontWeight: 'bold'
            }}
          >
            {motionActive ? 'ANIMATING...' : 'GSAP TARGET'}
          </div>
        </div>
      </section>

      <style jsx>{`
        .design-system-playground {
          padding-top: var(--space-8);
          padding-bottom: var(--space-16);
          position: relative;
        }

        .demo-header {
          margin-bottom: var(--space-10);
          text-align: center;
        }

        .demo-title {
          margin-top: var(--space-4);
          margin-bottom: var(--space-2);
        }

        .demo-subtitle {
          color: var(--text-muted);
          margin-bottom: var(--space-6);
        }

        .demo-controls-bar {
          display: flex;
          gap: var(--space-4);
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          background: var(--bg-card);
          padding: var(--space-4);
          border-radius: 16px;
          border: 1px solid var(--border-subtle);
        }

        .control-group {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }

        .demo-select {
          background: var(--bg-dark);
          color: var(--text-main);
          border: 1px solid var(--border-medium);
          padding: var(--space-2) var(--space-3);
          border-radius: 6px;
          outline: none;
        }

        .demo-section {
          margin-bottom: var(--space-8);
        }

        .type-sample-stack {
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
          margin-top: var(--space-4);
        }

        .type-label {
          display: block;
          color: var(--text-dim);
          margin-bottom: var(--space-1);
        }

        .color-swatch-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
          gap: var(--space-4);
          margin-top: var(--space-4);
        }

        .swatch-card {
          height: 90px;
          border-radius: 12px;
          padding: var(--space-3);
          display: flex;
          align-items: flex-end;
        }

        .swatch-name {
          font-size: 0.72rem;
        }

        .spacing-demo-stack {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
          margin-top: var(--space-4);
        }

        .width-box {
          padding: var(--space-4);
          background: rgba(255, 255, 255, 0.03);
          border: 1px dashed var(--border-medium);
          border-radius: 8px;
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .width-box.narrow { max-width: var(--max-width-narrow); border-color: var(--accent-gold); }
        .width-box.editorial { max-width: var(--max-width-editorial); border-color: var(--accent-blue); }
        .width-box.wide { max-width: var(--max-width-wide); }

        .card-demo-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: var(--space-6);
          margin-top: var(--space-4);
        }

        .motion-demo-box {
          margin-top: var(--space-4);
        }
      `}</style>
    </div>
  );
};

export default DesignSystemDemo;

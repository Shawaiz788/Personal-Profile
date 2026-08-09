import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../utils/gsap';

/**
 * PersonalChapters — Kumrat + Uncertainty + Why I Build + Future
 *
 * Kumrat: enormous photo reveal via clip-path wipe. Slow, breathing.
 * Uncertainty: words drift apart → fragment → resolve cleanly.
 * Why I Build: quiet editorial statement.
 * Future: forward-looking horizon.
 */
const PersonalChapters = () => {
  const kumratWrapperRef = useRef(null);
  const kumratSceneRef = useRef(null);
  const kumratImgRef = useRef(null);
  const kumratTextRef = useRef(null);

  const uncertainWrapperRef = useRef(null);
  const uncertainSceneRef = useRef(null);
  const word1Ref = useRef(null);
  const word2Ref = useRef(null);
  const word3Ref = useRef(null);
  const resolveRef = useRef(null);

  const purposeRef = useRef(null);
  const futureRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let ctx;
    const setup = () => {
      ctx = gsap.context(() => {

        // === KUMRAT: Slow clip-path photo reveal ===
        const kumratTl = gsap.timeline({
          scrollTrigger: {
            trigger: kumratWrapperRef.current,
            start: 'top top',
            end: '+=180%',
            pin: kumratSceneRef.current,
            scrub: 1.5,
            anticipatePin: 1,
          }
        });

        kumratTl
          .fromTo(kumratImgRef.current,
            { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.05 },
            { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, ease: 'power2.inOut', duration: 2.5 },
            0
          )
          .fromTo(kumratTextRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, ease: 'power2.out', duration: 0.8 },
            1.5
          );

        // === UNCERTAINTY: Words drift → fragment → resolve ===
        const uncertainTl = gsap.timeline({
          scrollTrigger: {
            trigger: uncertainWrapperRef.current,
            start: 'top top',
            end: '+=200%',
            pin: uncertainSceneRef.current,
            scrub: 1,
            anticipatePin: 1,
          }
        });

        // Initial — words appear stable
        uncertainTl
          .fromTo([word1Ref.current, word2Ref.current, word3Ref.current],
            { opacity: 0 },
            { opacity: 1, stagger: 0.2, duration: 0.5 },
            0
          )
          // Words start drifting
          .to(word1Ref.current, {
            x: '-3vw', y: '-1.5vh', letterSpacing: '0.12em', opacity: 0.7,
            ease: 'sine.inOut', duration: 1
          }, 0.8)
          .to(word2Ref.current, {
            x: '2.5vw', y: '1vh', letterSpacing: '0.2em', opacity: 0.6,
            ease: 'sine.inOut', duration: 1
          }, 0.9)
          .to(word3Ref.current, {
            x: '-1.5vw', y: '2.5vh', letterSpacing: '0.08em', opacity: 0.5,
            ease: 'sine.inOut', duration: 1
          }, 1.0)
          // Fragment — more extreme drift
          .to(word1Ref.current, {
            x: '-8vw', y: '-4vh', opacity: 0.25, rotate: -2,
            ease: 'power1.inOut', duration: 0.8
          }, 1.9)
          .to(word2Ref.current, {
            x: '6vw', y: '3.5vh', opacity: 0.2, rotate: 1.5,
            ease: 'power1.inOut', duration: 0.8
          }, 2.0)
          .to(word3Ref.current, {
            x: '-4vw', y: '6vh', opacity: 0.15, rotate: -1,
            ease: 'power1.inOut', duration: 0.8
          }, 2.1)
          // Resolve — words fade out, resolution appears
          .to([word1Ref.current, word2Ref.current, word3Ref.current],
            { opacity: 0, duration: 0.4 },
            2.8
          )
          .fromTo(resolveRef.current,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, ease: 'power3.out', duration: 0.7 },
            2.9
          );
      });
    };

    ScrollTrigger.refresh();
    setup();
    return () => { if (ctx) ctx.revert(); };
  }, []);

  return (
    <div id="section-personal" className="personal-chapters-outer">

      {/* === KUMRAT === */}
      <section ref={kumratWrapperRef} className="kumrat-scroll-wrapper">
        <div ref={kumratSceneRef} className="kumrat-scene">

          {/* Background — dark to let image breathe */}
          <div className="kumrat-scene-bg" />

          {/* Chapter annotation */}
          <div className="kumrat-annotation font-mono">
            CH. 09 &nbsp;// KUMRAT VALLEY
          </div>

          {/* Kumrat Framed Photo Showcase */}
          <div ref={kumratImgRef} className="kumrat-framed-container">
            <div className="kumrat-gold-frame">
              {/* Corner crosshairs */}
              <div className="frame-corner top-left font-mono">+</div>
              <div className="frame-corner top-right font-mono">+</div>
              <div className="frame-corner bottom-left font-mono">+</div>
              <div className="frame-corner bottom-right font-mono">+</div>

              {/* Frame Header Meta */}
              <div className="frame-meta-bar frame-meta-top font-mono">
                <span>[ EXPOSURE: KUMRAT VALLEY, PAKHTUNKHWA ]</span>
                <span>[ LAT 35.5342° N · ELEV 2,400M ]</span>
              </div>

              {/* Real Photo */}
              <div className="kumrat-photo-wrapper">
                <img
                  src="/assets/astro.png"
                  alt="Kumrat Valley Astrophotography - Shawaiz Ali"
                  className="kumrat-photo"
                />
              </div>

              {/* Frame Footer Meta */}
              <div className="frame-meta-bar frame-meta-bottom font-mono">
                <span>ASTROPHOTOGRAPHY &amp; OBSERVATION</span>
                <span>SHAWAIZ ALI REHMAN · 2024</span>
              </div>
            </div>
          </div>

          {/* Text — appears as image reveals */}
          <div ref={kumratTextRef} className="kumrat-text">
            <div className="kumrat-text-caption font-mono">CH. 09 // KUMRAT VALLEY PERSPECTIVE</div>
            <blockquote className="kumrat-text-quote font-display">
              "Stepping back under the Kumrat night sky gave me clarity.<br />
              Software matters most when it connects<br />
              back to human experience and real life."
            </blockquote>
          </div>
        </div>
      </section>

      {/* === UNCERTAINTY === */}
      <section ref={uncertainWrapperRef} className="uncertain-scroll-wrapper">
        <div ref={uncertainSceneRef} className="uncertain-scene">
          <div className="uncertain-annotation font-mono">
            CH. 10 &nbsp;// HONEST UNCERTAINTY
          </div>

          {/* Drifting words */}
          <div className="uncertain-words">
            <div ref={word1Ref} className="uncertain-word uncertain-word-1 font-display">
              I DON'T KNOW
            </div>
            <div ref={word2Ref} className="uncertain-word uncertain-word-2 font-display">
              IF I'M CHOOSING
            </div>
            <div ref={word3Ref} className="uncertain-word uncertain-word-3 font-display">
              THE RIGHT PATH.
            </div>
          </div>

          {/* Resolution */}
          <div ref={resolveRef} className="uncertain-resolve">
            <div className="uncertain-resolve-line1 font-display">BUT I KNOW</div>
            <div className="uncertain-resolve-line2 font-display">
              I WANT TO <span className="uncertain-resolve-accent">BUILD.</span>
            </div>
            <div className="uncertain-resolve-sub font-mono">AND THAT'S ENOUGH TO START.</div>
          </div>
        </div>
      </section>

      {/* === WHY I BUILD & FUTURE — quiet vertical sections === */}
      <section ref={purposeRef} className="purpose-section">
        <div className="purpose-container">
          <div className="purpose-tag font-mono">CH. 11 &nbsp;// WHY I BUILD</div>
          <blockquote className="purpose-quote font-display">
            "I don't build software just to accumulate<br />
            technical badges. I build to make<br />
            people's lives tangibly better."
          </blockquote>
          <div className="purpose-pillars">
            {['Human Impact', 'Technical Craft', 'Gratitude'].map((p, i) => (
              <div key={i} className="purpose-pillar">
                <span className="pillar-num font-mono">0{i + 1}</span>
                <span className="pillar-name">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={futureRef} className="future-section">
        <div className="future-container">
          <div className="future-tag font-mono">CH. 12 &nbsp;// THE HORIZON</div>
          <h2 className="future-headline font-display">
            What I'm building<br />
            <span className="future-accent">toward.</span>
          </h2>
          <p className="future-body">
            Whether through high-performance mobile apps, native Android systems, AI healthcare pipelines,
            or low-level systems engineering — my commitment remains constant: relentless growth,
            technical depth, and software built with purpose.
          </p>
        </div>
      </section>

      <style>{`
        .personal-chapters-outer {
          background: #080a0f;
        }

        /* === KUMRAT === */
        .kumrat-scroll-wrapper {
          position: relative;
          height: 260vh;
          background: #080a0f;
        }

        .kumrat-scene {
          position: relative;
          width: 100%;
          height: 100vh;
          overflow: hidden;
          background: #080a0f;
          display: flex;
          align-items: flex-end;
          justify-content: center;
        }

        .kumrat-scene-bg {
          position: absolute;
          inset: 0;
          background: #080a0f;
          z-index: 0;
        }

        .kumrat-annotation {
          position: absolute;
          top: 8vh;
          left: 5vw;
          font-size: 0.68rem;
          letter-spacing: 0.2em;
          color: rgba(212, 163, 89, 0.5);
          z-index: 10;
        }

        .kumrat-framed-container {
          position: absolute;
          inset: 0;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6vh 5vw 16vh 5vw;
          will-change: clip-path, transform;
        }

        .kumrat-gold-frame {
          position: relative;
          width: min(920px, 90vw);
          border: 2px solid #d4a359;
          border-radius: 8px;
          background: rgba(12, 16, 24, 0.95);
          box-shadow: 0 0 35px rgba(212, 163, 89, 0.25), 0 20px 50px rgba(0, 0, 0, 0.8);
          padding: 1rem 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .frame-corner {
          position: absolute;
          font-size: 1.1rem;
          color: #d4a359;
          line-height: 1;
          pointer-events: none;
          font-weight: 700;
        }

        .frame-corner.top-left { top: -7px; left: -7px; }
        .frame-corner.top-right { top: -7px; right: -7px; }
        .frame-corner.bottom-left { bottom: -7px; left: -7px; }
        .frame-corner.bottom-right { bottom: -7px; right: -7px; }

        .frame-meta-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.65rem;
          letter-spacing: 0.16em;
          color: #d4a359;
          opacity: 0.9;
        }

        .kumrat-photo-wrapper {
          position: relative;
          width: 100%;
          height: 48vh;
          overflow: hidden;
          border-radius: 4px;
          border: 1px solid rgba(212, 163, 89, 0.35);
        }

        .kumrat-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 30%;
          display: block;
          filter: contrast(1.05) brightness(0.95);
          transition: transform 0.8s ease;
        }

        .kumrat-photo:hover {
          transform: scale(1.02);
        }

        .kumrat-text {
          position: relative;
          z-index: 10;
          padding: 2rem 2rem;
          text-align: center;
          background: linear-gradient(to top, rgba(8,10,15,0.98) 0%, rgba(8,10,15,0.7) 60%, transparent 100%);
          width: 100%;
          padding-bottom: 4vh;
          will-change: opacity, transform;
        }

        .kumrat-text-caption {
          font-size: 0.65rem;
          letter-spacing: 0.22em;
          color: var(--accent-gold);
          margin-bottom: 0.75rem;
          font-weight: 600;
        }

        .kumrat-text-quote {
          font-size: clamp(1.1rem, 2.3vw, 1.7rem);
          line-height: 1.5;
          color: #f3f4f6;
          font-style: italic;
          font-family: 'Playfair Display', Georgia, serif;
          font-weight: 400;
          border: none;
          padding: 0;
          max-width: 720px;
          margin: 0 auto;
        }

        /* === UNCERTAINTY === */
        .uncertain-scroll-wrapper {
          position: relative;
          height: 280vh;
          background: #080a0f;
        }

        .uncertain-scene {
          position: relative;
          width: 100%;
          height: 100vh;
          overflow: hidden;
          background: #080a0f;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .uncertain-annotation {
          position: absolute;
          top: 8vh;
          left: 5vw;
          font-size: 0.68rem;
          letter-spacing: 0.2em;
          color: rgba(212, 163, 89, 0.5);
        }

        .uncertain-words {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          text-align: center;
        }

        .uncertain-word {
          font-size: clamp(1.8rem, 4.5vw, 4rem);
          font-weight: 800;
          letter-spacing: -0.02em;
          color: rgba(243, 244, 246, 0.6);
          will-change: transform, opacity, letter-spacing;
          line-height: 1.1;
        }

        .uncertain-word-1 { color: rgba(243, 244, 246, 0.7); }
        .uncertain-word-2 { color: rgba(243, 244, 246, 0.5); }
        .uncertain-word-3 { color: rgba(243, 244, 246, 0.4); }

        .uncertain-resolve {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 0.5rem;
          will-change: opacity, transform;
        }

        .uncertain-resolve-line1 {
          font-size: clamp(1.5rem, 4vw, 3.5rem);
          font-weight: 700;
          color: rgba(243, 244, 246, 0.7);
          letter-spacing: -0.02em;
        }

        .uncertain-resolve-line2 {
          font-size: clamp(2rem, 6vw, 5rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          color: #f3f4f6;
        }

        .uncertain-resolve-accent {
          color: var(--accent-gold);
          font-style: italic;
          font-family: 'Playfair Display', Georgia, serif;
        }

        .uncertain-resolve-sub {
          font-size: 0.65rem;
          letter-spacing: 0.22em;
          color: rgba(107, 114, 128, 0.6);
          margin-top: 1.5rem;
        }

        /* === PURPOSE === */
        .purpose-section {
          padding: clamp(5rem, 12vw, 9rem) clamp(1.5rem, 6vw, 5rem);
          background: #0e121b;
          text-align: center;
        }

        .purpose-container {
          max-width: 820px;
          margin: 0 auto;
        }

        .purpose-tag {
          font-size: 0.65rem;
          letter-spacing: 0.22em;
          color: rgba(212, 163, 89, 0.6);
          margin-bottom: 2rem;
        }

        .purpose-quote {
          font-size: clamp(1.5rem, 3.5vw, 2.5rem);
          line-height: 1.4;
          color: #f3f4f6;
          font-style: italic;
          font-family: 'Playfair Display', Georgia, serif;
          font-weight: 400;
          border: none;
          padding: 0;
          margin: 0 0 3rem 0;
        }

        .purpose-pillars {
          display: flex;
          gap: 2rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .purpose-pillar {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.35rem;
        }

        .pillar-num {
          font-size: 0.6rem;
          letter-spacing: 0.14em;
          color: rgba(212, 163, 89, 0.6);
        }

        .pillar-name {
          font-size: 0.875rem;
          font-weight: 600;
          color: rgba(243, 244, 246, 0.7);
        }

        /* === FUTURE === */
        .future-section {
          padding: clamp(5rem, 12vw, 9rem) clamp(1.5rem, 6vw, 5rem);
          background: #080a0f;
          text-align: center;
        }

        .future-container {
          max-width: 800px;
          margin: 0 auto;
        }

        .future-tag {
          font-size: 0.65rem;
          letter-spacing: 0.22em;
          color: rgba(212, 163, 89, 0.5);
          margin-bottom: 2rem;
        }

        .future-headline {
          font-size: clamp(2.5rem, 6vw, 5.5rem);
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -0.03em;
          color: #f3f4f6;
          margin-bottom: 2rem;
        }

        .future-accent {
          color: var(--accent-gold);
          font-style: italic;
          font-family: 'Playfair Display', Georgia, serif;
        }

        .future-body {
          font-size: clamp(0.9rem, 1.5vw, 1.05rem);
          line-height: 1.7;
          color: rgba(156, 163, 175, 0.8);
          max-width: 640px;
          margin: 0 auto;
        }

        @media (max-width: 640px) {
          .kumrat-scroll-wrapper { height: 220vh; }
          .uncertain-scroll-wrapper { height: 240vh; }
        }
      `}</style>
    </div>
  );
};

export default PersonalChapters;

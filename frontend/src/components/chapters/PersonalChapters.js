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

          {/* The enormous image — SVG landscape proxy (no actual photo needed) */}
          <div ref={kumratImgRef} className="kumrat-image-wrapper" aria-label="Kumrat Valley landscape">
            <svg viewBox="0 0 1200 600" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
              {/* Sky gradient */}
              <defs>
                <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0c1a2e" />
                  <stop offset="40%" stopColor="#1a2d4a" />
                  <stop offset="100%" stopColor="#0e3024" />
                </linearGradient>
                <linearGradient id="mtn1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1a3520" />
                  <stop offset="100%" stopColor="#0e1a14" />
                </linearGradient>
                <linearGradient id="mtn2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#243d28" />
                  <stop offset="100%" stopColor="#0e1a14" />
                </linearGradient>
                <linearGradient id="river" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(56,189,248,0.25)" />
                  <stop offset="100%" stopColor="rgba(56,189,248,0.08)" />
                </linearGradient>
              </defs>

              {/* Sky */}
              <rect width="1200" height="600" fill="url(#sky)" />

              {/* Stars */}
              {Array.from({ length: 60 }, (_, i) => (
                <circle key={i}
                  cx={Math.sin(i * 137.5 * Math.PI / 180) * 600 + 600}
                  cy={Math.cos(i * 83.7 * Math.PI / 180) * 120 + 80}
                  r={Math.random() * 1.2 + 0.3}
                  fill="rgba(255,255,255,0.7)"
                  opacity={0.3 + Math.random() * 0.7}
                />
              ))}

              {/* Far mountains */}
              <path d="M0 400 L100 300 L200 350 L300 280 L400 320 L500 260 L600 300 L700 240 L800 280 L900 250 L1000 310 L1100 270 L1200 300 L1200 600 L0 600 Z"
                fill="url(#mtn1)" opacity="0.8" />
              {/* Near mountains */}
              <path d="M0 480 L80 400 L180 440 L300 380 L420 420 L500 360 L620 400 L750 340 L880 390 L1000 360 L1100 410 L1200 370 L1200 600 L0 600 Z"
                fill="url(#mtn2)" />
              {/* Pine trees silhouettes */}
              {[50, 120, 190, 260, 900, 970, 1040, 1110].map((x, i) => (
                <g key={i}>
                  <polygon points={`${x},${480 - i * 3} ${x - 18},530 ${x + 18},530`}
                    fill="#0a1a0f" opacity="0.9" />
                  <polygon points={`${x},${455 - i * 3} ${x - 12},490 ${x + 12},490`}
                    fill="#0c200e" opacity="0.85" />
                </g>
              ))}
              {/* River */}
              <path d="M350 520 Q450 510 550 525 Q650 540 750 520 Q850 500 950 510 L950 560 Q850 545 750 560 Q650 575 550 560 Q450 545 350 560 Z"
                fill="url(#river)" />
              {/* Moon */}
              <circle cx="900" cy="80" r="35" fill="rgba(255,248,220,0.15)" />
              <circle cx="910" cy="75" r="30" fill="rgba(255,248,220,0.08)" />
            </svg>
          </div>

          {/* Text — appears subtly as image reveals */}
          <div ref={kumratTextRef} className="kumrat-text">
            <div className="kumrat-text-caption font-mono">KUMRAT VALLEY, KHYBER PAKHTUNKHWA</div>
            <blockquote className="kumrat-text-quote font-display">
              "Stepping back gave me perspective.<br />
              Software matters most when it connects<br />
              back to human experience."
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

        .kumrat-image-wrapper {
          position: absolute;
          inset: 0;
          z-index: 2;
          overflow: hidden;
          will-change: clip-path, transform;
        }

        .kumrat-text {
          position: relative;
          z-index: 10;
          padding: 3rem 2rem;
          text-align: center;
          background: linear-gradient(to top, rgba(8,10,15,0.95) 0%, transparent 100%);
          width: 100%;
          padding-bottom: 5vh;
          will-change: opacity, transform;
        }

        .kumrat-text-caption {
          font-size: 0.62rem;
          letter-spacing: 0.2em;
          color: rgba(212, 163, 89, 0.6);
          margin-bottom: 1rem;
        }

        .kumrat-text-quote {
          font-size: clamp(1.1rem, 2.5vw, 1.8rem);
          line-height: 1.5;
          color: rgba(243, 244, 246, 0.85);
          font-style: italic;
          font-family: 'Playfair Display', Georgia, serif;
          font-weight: 400;
          border: none;
          padding: 0;
          max-width: 680px;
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

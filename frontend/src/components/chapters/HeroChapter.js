import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../utils/gsap';

/**
 * HeroChapter — 300vh Pinned Spatial Parallax Scene
 *
 * The viewport is pinned. Scroll drives the scene:
 * 0–25%:  Enormous "SHAWAIZ" centered. Background grid drifts at 0.3x.
 * 25–50%: Name scales down to headline. Engineer identity slides in from right.
 *          A thin vertical line draws downward from the name.
 * 50–75%: Background annotation text drifts left at 0.4x while foreground stays.
 *          "I've always liked building things" reveals via clip-path from below.
 * 75–100%: Hero exits LEFT while the story begins underneath.
 */
const HeroChapter = () => {
  const wrapperRef = useRef(null);
  const sceneRef = useRef(null);
  const bigNameRef = useRef(null);
  const surnameRef = useRef(null);
  const identityRef = useRef(null);
  const vertLineRef = useRef(null);
  const bgAnnotationRef = useRef(null);
  const statementRef = useRef(null);
  const scrollPromptRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let ctx;
    const init = () => {
      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top top',
            end: '+=250%',
            pin: sceneRef.current,
            scrub: 1,
            anticipatePin: 1,
          }
        });

        // === 0–25% === Big name stays, background grid drifts
        tl.to(gridRef.current, { x: '-8%', ease: 'none', duration: 1 }, 0)

        // === 25–50% === Name scales down, identity slides in, vertical line draws
          .to(bigNameRef.current, {
            scale: 0.65,
            y: '-20vh',
            ease: 'power2.inOut',
            duration: 1
          }, 1)
          .to(surnameRef.current, {
            scale: 0.65,
            y: '-20vh',
            ease: 'power2.inOut',
            duration: 1
          }, 1)
          .fromTo(identityRef.current,
            { opacity: 0, x: '8vw' },
            { opacity: 1, x: 0, ease: 'power3.out', duration: 0.8 },
            1.4
          )
          .fromTo(vertLineRef.current,
            { scaleY: 0, transformOrigin: 'top center' },
            { scaleY: 1, ease: 'power2.inOut', duration: 0.7 },
            1.5
          )

        // === 50–75% === bg annotation drifts, statement reveals
          .to(bgAnnotationRef.current, { x: '-15vw', ease: 'none', duration: 1 }, 2)
          .fromTo(statementRef.current,
            { clipPath: 'inset(100% 0% 0% 0%)', y: 20 },
            { clipPath: 'inset(0% 0% 0% 0%)', y: 0, ease: 'power4.out', duration: 0.9 },
            2.1
          )
          .to(scrollPromptRef.current, { opacity: 0, duration: 0.4 }, 2)

        // === 75–100% === Scene exits left, identity disappears
          .to(sceneRef.current, {
            x: '-100vw',
            ease: 'power3.in',
            duration: 1
          }, 3)
          .to([bigNameRef.current, surnameRef.current, identityRef.current, statementRef.current], {
            opacity: 0,
            duration: 0.5
          }, 3);
      });
    };

    // Ensure DOM is ready
    ScrollTrigger.refresh();
    init();

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section id="section-hero" ref={wrapperRef} className="hero-scroll-wrapper">
      {/* The pinned scene */}
      <div ref={sceneRef} className="hero-scene">

        {/* Background layer — drifts at slower speed */}
        <div ref={gridRef} className="hero-bg-layer" aria-hidden="true">
          <div className="hero-grid-lines" />
          <span ref={bgAnnotationRef} className="hero-bg-annotation font-mono">
            MOBILE&nbsp;&nbsp;/&nbsp;&nbsp;SYSTEMS&nbsp;&nbsp;/&nbsp;&nbsp;SOFTWARE&nbsp;&nbsp;/&nbsp;&nbsp;ENGINEERING&nbsp;&nbsp;/&nbsp;&nbsp;LAHORE
          </span>
        </div>

        {/* Main name — enormous */}
        <div className="hero-name-group">
          <h1 ref={bigNameRef} className="hero-name-first font-display">
            SHAWAIZ
          </h1>
          <div ref={surnameRef} className="hero-name-second font-display">
            ALI REHMAN
          </div>
        </div>

        {/* Identity — slides in at 25% */}
        <div ref={identityRef} className="hero-identity font-mono">
          <div className="hero-identity-line" />
          <span>MOBILE &amp; SOFTWARE ENGINEER</span>
          <div ref={vertLineRef} className="hero-vert-line" />
        </div>

        {/* Scroll-revealed statement */}
        <div ref={statementRef} className="hero-statement font-display">
          I've always liked<br />
          <em>building things.</em>
        </div>

        {/* Scroll prompt */}
        <div ref={scrollPromptRef} className="hero-scroll-cue font-mono">
          <div className="scroll-cue-line" />
          <span>SCROLL</span>
        </div>
      </div>

      <style>{`
        .hero-scroll-wrapper {
          position: relative;
          height: 350vh; /* scroll distance for the scene */
          background: #080a0f;
        }

        .hero-scene {
          position: relative;
          width: 100%;
          height: 100vh;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #080a0f;
          will-change: transform;
        }

        /* Background layer */
        .hero-bg-layer {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          will-change: transform;
        }

        .hero-grid-lines {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(212, 163, 89, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212, 163, 89, 0.04) 1px, transparent 1px);
          background-size: 80px 80px;
        }

        .hero-bg-annotation {
          position: absolute;
          bottom: 12%;
          left: -5%;
          font-size: clamp(0.7rem, 1.1vw, 0.85rem);
          letter-spacing: 0.28em;
          color: rgba(212, 163, 89, 0.75);
          font-weight: 600;
          white-space: nowrap;
          will-change: transform;
        }

        /* Name group — foreground */
        .hero-name-group {
          position: absolute;
          z-index: 10;
          text-align: center;
          will-change: transform;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.2rem;
        }

        .hero-name-first {
          font-size: clamp(2.4rem, 7.5vw, 5.5rem);
          font-weight: 800;
          line-height: 1.0;
          letter-spacing: -0.03em;
          color: #f3f4f6;
          margin: 0;
          will-change: transform, opacity;
          transform-origin: center center;
        }

        .hero-name-second {
          font-size: clamp(1.3rem, 3.8vw, 3rem);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: -0.01em;
          color: rgba(212, 163, 89, 0.85);
          will-change: transform, opacity;
          transform-origin: center center;
        }

        /* Identity block */
        .hero-identity {
          position: absolute;
          z-index: 15;
          right: 6vw;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          align-items: center;
          gap: 1rem;
          opacity: 0;
          will-change: opacity, transform;
        }

        .hero-identity-line {
          width: 32px;
          height: 1px;
          background: var(--accent-gold);
        }

        .hero-identity span {
          font-size: clamp(0.6rem, 0.9vw, 0.78rem);
          letter-spacing: 0.22em;
          color: var(--accent-gold);
          white-space: nowrap;
        }

        .hero-vert-line {
          position: absolute;
          left: -4rem;
          top: 50%;
          width: 1px;
          height: 60vh;
          background: linear-gradient(to bottom, var(--accent-gold), transparent);
          transform: translateY(-50%);
          will-change: transform;
        }

        /* Statement */
        .hero-statement {
          position: absolute;
          z-index: 12;
          bottom: 15vh;
          left: 50%;
          transform: translateX(-50%);
          font-size: clamp(1.8rem, 4vw, 3.5rem);
          line-height: 1.15;
          color: #f3f4f6;
          text-align: center;
          will-change: clip-path, transform;
          white-space: nowrap;
        }

        .hero-statement em {
          font-style: italic;
          color: var(--accent-gold);
          font-family: 'Playfair Display', Georgia, serif;
        }

        /* Scroll cue */
        .hero-scroll-cue {
          position: absolute;
          z-index: 20;
          bottom: 4vh;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.65rem;
          letter-spacing: 0.22em;
          color: rgba(107, 114, 128, 0.7);
          will-change: opacity;
        }

        .scroll-cue-line {
          width: 1px;
          height: 36px;
          background: linear-gradient(to bottom, rgba(212, 163, 89, 0.5), transparent);
          animation: heroPulse 2s infinite ease-in-out;
        }

        @keyframes heroPulse {
          0%, 100% { opacity: 0.3; transform: scaleY(0.5); }
          50% { opacity: 1; transform: scaleY(1); }
        }

        @media (max-width: 640px) {
          .hero-name-first {
            font-size: clamp(3.2rem, 18vw, 5rem);
          }
          .hero-name-second {
            font-size: clamp(1.5rem, 8vw, 2.5rem);
          }
          .hero-identity {
            right: 2vw;
            top: 15%;
            transform: none;
          }
          .hero-statement {
            font-size: clamp(1.3rem, 5vw, 2rem);
            white-space: normal;
            width: 90%;
            text-align: center;
          }
          .hero-scroll-wrapper {
            height: 280vh;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroChapter;

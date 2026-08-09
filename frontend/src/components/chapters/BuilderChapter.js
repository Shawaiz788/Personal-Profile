import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../utils/gsap';

/**
 * BuilderChapter — Visual Memory Workbench (250vh pinned scene)
 *
 * Scroll drives a visual sequence on a dark canvas:
 * 0–15%:  "BEFORE SOFTWARE" annotation appears
 * 15–40%: SVG airplane outline draws via stroke-dashoffset
 * 40–55%: Airplane flies horizontally across the viewport
 * 55–70%: Hydraulic components assemble (syringe + pipe SVGs)
 * 70–85%: Electrolysis diagram animates
 * 85–100%: Closing statement: "I didn't know how to code yet."
 */
const BuilderChapter = () => {
  const wrapperRef = useRef(null);
  const sceneRef = useRef(null);
  const annotationRef = useRef(null);
  const airplaneRef = useRef(null);
  const airplanePathRef = useRef(null);
  const hydraulicRef = useRef(null);
  const electrolysisRef = useRef(null);
  const closingRef = useRef(null);
  const contrailRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let ctx;
    const setup = () => {
      // Set initial stroke-dasharray for the airplane path
      if (airplanePathRef.current) {
        const len = airplanePathRef.current.getTotalLength?.() || 300;
        gsap.set(airplanePathRef.current, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
      }

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top top',
            end: '+=230%',
            pin: sceneRef.current,
            scrub: 1.2,
            anticipatePin: 1,
          }
        });

        // 0–15%: annotation appears
        tl.fromTo(annotationRef.current,
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, ease: 'power2.out', duration: 0.4 },
          0
        )

        // 15–40%: airplane draws
        .to(airplanePathRef.current, {
          strokeDashoffset: 0,
          ease: 'power1.inOut',
          duration: 1.2
        }, 0.4)
        .fromTo(airplaneRef.current,
          { opacity: 0 },
          { opacity: 1, ease: 'none', duration: 0.2 },
          0.4
        )

        // 40–55%: airplane flies across, contrail appears
        .to(airplaneRef.current, {
          x: '95vw',
          ease: 'power1.in',
          duration: 0.8
        }, 1.8)
        .fromTo(contrailRef.current,
          { width: 0, opacity: 0.7 },
          { width: '90vw', opacity: 0, ease: 'power1.out', duration: 0.8 },
          1.8
        )

        // 55–70%: hydraulic components assemble
        .fromTo(hydraulicRef.current,
          { opacity: 0, scale: 0.85, y: 30 },
          { opacity: 1, scale: 1, y: 0, ease: 'back.out(1.5)', duration: 0.8 },
          2.7
        )
        .fromTo(hydraulicRef.current.querySelectorAll('.hyd-part'),
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, stagger: 0.12, ease: 'power2.out', duration: 0.5 },
          2.9
        )

        // 70–85%: electrolysis diagram
        .fromTo(electrolysisRef.current,
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, ease: 'power2.out', duration: 0.7 },
          3.6
        )
        .fromTo(electrolysisRef.current.querySelectorAll('.elec-bubble'),
          { opacity: 0, y: 5 },
          { opacity: 1, y: 0, stagger: 0.08, ease: 'none', duration: 0.3, yoyo: true, repeat: -1 },
          3.8
        )

        // 85–100%: closing statement
        .to([hydraulicRef.current, electrolysisRef.current, airplaneRef.current],
          { opacity: 0, duration: 0.4 },
          4.3
        )
        .fromTo(closingRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, ease: 'power3.out', duration: 0.8 },
          4.4
        );
      });
    };

    ScrollTrigger.refresh();
    setup();
    return () => { if (ctx) ctx.revert(); };
  }, []);

  return (
    <section ref={wrapperRef} className="builder-scroll-wrapper">
      <div ref={sceneRef} className="builder-scene">

        {/* Background grid lines */}
        <div className="builder-grid-bg" aria-hidden="true" />

        {/* Annotation label */}
        <div ref={annotationRef} className="builder-annotation font-mono">
          CH. 01 &nbsp;// BEFORE SOFTWARE
        </div>

        {/* Airplane SVG */}
        <div ref={airplaneRef} className="airplane-container" aria-hidden="true">
          {/* Contrail line */}
          <div ref={contrailRef} className="airplane-contrail" />
          <svg
            viewBox="0 0 220 80"
            width="180"
            height="65"
            fill="none"
            className="airplane-svg"
          >
            {/* Airplane body */}
            <path
              ref={airplanePathRef}
              d="M10 40 L60 35 L120 20 L170 30 L200 40 L170 50 L120 60 L60 45 Z
                 M60 38 L60 25 L90 15 L100 35
                 M170 40 L190 30 L195 40 L190 50 Z
                 M60 42 L60 55 L80 62 L90 50"
              stroke="rgba(212,163,89,0.8)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Hydraulic assembly */}
        <div ref={hydraulicRef} className="hydraulic-assembly" aria-hidden="true">
          <div className="hyd-label font-mono">HYDRAULIC LIFT</div>
          <svg viewBox="0 0 280 180" width="280" height="180" fill="none">
            {/* Main cylinder */}
            <rect className="hyd-part" x="110" y="20" width="60" height="100" rx="4"
              stroke="rgba(56,189,248,0.7)" strokeWidth="1.5" fill="rgba(56,189,248,0.04)" />
            {/* Piston rod */}
            <rect className="hyd-part" x="128" y="80" width="24" height="60" rx="2"
              stroke="rgba(212,163,89,0.8)" strokeWidth="1.5" fill="rgba(212,163,89,0.06)" />
            {/* Left syringe */}
            <path className="hyd-part"
              d="M40 80 L100 80 L100 95 L50 95 Z M40 80 L40 95 M30 87 L40 87"
              stroke="rgba(56,189,248,0.7)" strokeWidth="1.5" strokeLinecap="round" />
            {/* Right syringe */}
            <path className="hyd-part"
              d="M180 80 L240 80 L240 95 L190 95 Z M240 80 L240 95 M240 87 L250 87"
              stroke="rgba(56,189,248,0.7)" strokeWidth="1.5" strokeLinecap="round" />
            {/* Connecting pipes */}
            <path className="hyd-part"
              d="M100 87 L110 87 M170 87 L180 87"
              stroke="rgba(212,163,89,0.5)" strokeWidth="1.5" strokeDasharray="4 2" />
            {/* Platform on top */}
            <rect className="hyd-part" x="70" y="10" width="140" height="14" rx="3"
              stroke="rgba(212,163,89,0.6)" strokeWidth="1.5" fill="rgba(212,163,89,0.04)" />
            {/* Labels */}
            <text className="hyd-part" x="100" y="165" fill="rgba(212,163,89,0.6)"
              fontSize="9" fontFamily="monospace" letterSpacing="1">SYRINGE • PIPE • PRESSURE</text>
          </svg>
        </div>

        {/* Electrolysis diagram */}
        <div ref={electrolysisRef} className="electrolysis-assembly" aria-hidden="true">
          <div className="elec-label font-mono">ELECTROLYSIS SETUP</div>
          <svg viewBox="0 0 200 160" width="200" height="160" fill="none">
            {/* Beaker */}
            <path d="M40 30 L40 130 Q40 145 55 145 L145 145 Q160 145 160 130 L160 30 Z"
              stroke="rgba(56,189,248,0.6)" strokeWidth="1.5" fill="rgba(56,189,248,0.03)" />
            {/* Water level */}
            <path d="M40 90 Q100 85 160 90"
              stroke="rgba(56,189,248,0.4)" strokeWidth="1" strokeDasharray="4 3" />
            {/* Left electrode */}
            <rect x="75" y="20" width="6" height="80" rx="2"
              stroke="rgba(212,163,89,0.8)" strokeWidth="1.5" fill="rgba(212,163,89,0.1)" />
            {/* Right electrode */}
            <rect x="119" y="20" width="6" height="80" rx="2"
              stroke="rgba(56,189,248,0.8)" strokeWidth="1.5" fill="rgba(56,189,248,0.1)" />
            {/* Bubbles */}
            {[78, 82, 86].map((x, i) => (
              <circle key={i} className="elec-bubble" cx={x} cy={70 - i * 12} r="3"
                fill="rgba(212,163,89,0.4)" />
            ))}
            {[122, 126, 130].map((x, i) => (
              <circle key={i} className="elec-bubble" cx={x} cy={70 - i * 12} r="3"
                fill="rgba(56,189,248,0.4)" />
            ))}
            {/* Battery */}
            <rect x="78" y="5" width="44" height="14" rx="2"
              stroke="rgba(212,163,89,0.6)" strokeWidth="1" fill="rgba(212,163,89,0.05)" />
            <text x="85" y="15" fill="rgba(212,163,89,0.7)" fontSize="7" fontFamily="monospace">9V BATTERY</text>
            {/* Labels */}
            <text x="60" y="155" fill="rgba(107,114,128,0.7)" fontSize="8" fontFamily="monospace">–</text>
            <text x="120" y="155" fill="rgba(107,114,128,0.7)" fontSize="8" fontFamily="monospace">+</text>
          </svg>
        </div>

        {/* Closing statement */}
        <div ref={closingRef} className="builder-closing">
          <blockquote className="builder-closing-quote font-display">
            "I didn't know how to code yet.<br />
            I just knew I liked making things work."
          </blockquote>
          <div className="builder-closing-meta font-mono">
            BEFORE THE CODE &nbsp;—&nbsp; LAHORE, PAKISTAN
          </div>
        </div>
      </div>

      <style>{`
        .builder-scroll-wrapper {
          position: relative;
          height: 320vh;
          background: #080a0f;
        }

        .builder-scene {
          position: relative;
          width: 100%;
          height: 100vh;
          overflow: hidden;
          background: #080a0f;
          display: flex;
          align-items: center;
          justify-content: center;
          will-change: transform;
        }

        .builder-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(56, 189, 248, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(56, 189, 248, 0.03) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
        }

        .builder-annotation {
          position: absolute;
          top: 8vh;
          left: 5vw;
          font-size: 0.68rem;
          letter-spacing: 0.2em;
          color: rgba(212, 163, 89, 0.6);
          will-change: opacity, transform;
        }

        .airplane-container {
          position: absolute;
          left: -10vw;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          align-items: center;
          will-change: transform, opacity;
        }

        .airplane-contrail {
          position: absolute;
          left: -90vw;
          top: 50%;
          transform: translateY(-50%);
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(212,163,89,0.4));
          will-change: width, opacity;
        }

        .airplane-svg {
          filter: drop-shadow(0 0 8px rgba(212,163,89,0.3));
        }

        .hydraulic-assembly {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
          will-change: opacity, transform;
        }

        .hyd-label {
          font-size: 0.62rem;
          letter-spacing: 0.18em;
          color: rgba(56, 189, 248, 0.6);
          margin-bottom: 0.75rem;
        }

        .electrolysis-assembly {
          position: absolute;
          right: 12vw;
          top: 50%;
          transform: translateY(-50%);
          text-align: center;
          will-change: opacity, transform;
        }

        .elec-label {
          font-size: 0.62rem;
          letter-spacing: 0.18em;
          color: rgba(212, 163, 89, 0.6);
          margin-bottom: 0.75rem;
        }

        .builder-closing {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 3rem;
          will-change: opacity, transform;
        }

        .builder-closing-quote {
          font-size: clamp(1.6rem, 3.5vw, 2.8rem);
          line-height: 1.4;
          color: #f3f4f6;
          font-style: italic;
          font-family: 'Playfair Display', Georgia, serif;
          font-weight: 400;
          max-width: 700px;
          border: none;
          padding: 0;
          margin-bottom: 1.5rem;
        }

        .builder-closing-meta {
          font-size: 0.68rem;
          letter-spacing: 0.2em;
          color: rgba(107, 114, 128, 0.6);
        }

        @media (max-width: 640px) {
          .hydraulic-assembly,
          .electrolysis-assembly {
            transform: translate(-50%, -50%) scale(0.75);
          }
          .electrolysis-assembly {
            right: auto;
            left: 50%;
          }
          .builder-scroll-wrapper {
            height: 260vh;
          }
        }
      `}</style>
    </section>
  );
};

export default BuilderChapter;

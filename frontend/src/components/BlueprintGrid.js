import React from 'react';

/**
 * BlueprintGrid — Selective schematic engineering grid overlay.
 * Appears during technical chapters (C++, x86, system architecture, mobile apps)
 * and disappears or scales down during emotional/personal narrative chapters.
 */
const BlueprintGrid = ({
  visible = true,
  variant = 'technical', // 'technical' | 'subtle' | 'none'
  opacity = 0.15,
  showCoordinates = true,
  className = ''
}) => {
  if (!visible || variant === 'none') {
    return null;
  }

  const isSubtle = variant === 'subtle';
  const effectiveOpacity = isSubtle ? opacity * 0.4 : opacity;

  return (
    <div
      className={`blueprint-grid-wrapper ${className}`}
      style={{ opacity: effectiveOpacity }}
      aria-hidden="true"
    >
      <div className="blueprint-grid-pattern" />
      {showCoordinates && !isSubtle && (
        <div className="blueprint-coordinates">
          <span className="coord top-left">SYS_REF // 31.5204° N, 74.3587° E</span>
          <span className="coord top-right">ARCH_TYPE // MOBILE & SYSTEMS</span>
          <span className="coord bottom-left">SCALE // 1:1 REPO_MAP</span>
          <span className="coord bottom-right">CHAPTER_LAYER // VERIFIED</span>
        </div>
      )}

      <style jsx>{`
        .blueprint-grid-wrapper {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: var(--z-grid, 1);
          overflow: hidden;
          transition: opacity var(--duration-slow) var(--ease-subtle);
        }

        .blueprint-grid-pattern {
          position: absolute;
          inset: 0;
          background-size: 40px 40px;
          background-image: 
            linear-gradient(to right, var(--border-blueprint) 1px, transparent 1px),
            linear-gradient(to bottom, var(--border-blueprint) 1px, transparent 1px);
        }

        .blueprint-coordinates {
          position: absolute;
          inset: var(--space-4);
          display: flex;
          justify-content: space-between;
          pointer-events: none;
        }

        .coord {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          letter-spacing: 0.14em;
          color: var(--accent-blue);
          opacity: 0.6;
          text-transform: uppercase;
        }

        .top-left { position: absolute; top: 12px; left: 16px; }
        .top-right { position: absolute; top: 12px; right: 16px; }
        .bottom-left { position: absolute; bottom: 12px; left: 16px; }
        .bottom-right { position: absolute; bottom: 12px; right: 16px; }

        @media (max-width: 768px) {
          .blueprint-coordinates {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default BlueprintGrid;

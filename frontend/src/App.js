import React, { useState, useEffect, useCallback, useRef } from 'react';
import './App.css';
import './styles/design-system.css';
import StoryContainer from './components/StoryContainer';
import QuickView from './components/QuickView';
import SudokuPage from './pages/SudokuPage';
import { FiDownload, FiTerminal, FiChevronUp, FiMenu, FiX, FiBookOpen, FiCode, FiHeart, FiMail, FiZap, FiFilm } from 'react-icons/fi';

const getInitialRoute = () => {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.toLowerCase();
  const search = window.location.search.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (
    path === '/sudoku' ||
    path.startsWith('/sudoku/') ||
    path === '/games/sudoku' ||
    search.includes('page=sudoku') ||
    hash === '#sudoku'
  ) {
    return 'sudoku';
  }
  return 'home';
};

// Quick View — a condensed, single-screen recruiter mode alongside the full
// cinematic story. Shareable via /?view=quick, and remembered for the
// session so a reload doesn't dump the visitor back into the intro.
const getInitialViewMode = () => {
  if (typeof window === 'undefined') return 'story';
  const search = window.location.search.toLowerCase();
  if (search.includes('view=quick')) return 'quick';
  if (search.includes('view=story')) return 'story';
  try {
    const saved = sessionStorage.getItem('view_mode');
    if (saved === 'quick' || saved === 'story') return saved;
  } catch (e) { /* sessionStorage unavailable — fall through to default */ }
  return 'story';
};

function App() {
  const [currentRoute, setCurrentRoute] = useState(getInitialRoute);
  const [navScrolled, setNavScrolled] = useState(false);
  const [navExpandedByUser, setNavExpandedByUser] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' && window.innerWidth <= 768
  );
  const [activeTab, setActiveTab] = useState('story');
  const [viewMode, setViewMode] = useState(getInitialViewMode);
  const lastHashRef = useRef(null);

  const toggleViewMode = () => {
    setViewMode((prev) => {
      const next = prev === 'story' ? 'quick' : 'story';
      try { sessionStorage.setItem('view_mode', next); } catch (e) { /* ignore */ }
      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        url.searchParams.set('view', next);
        window.history.replaceState(null, '', url.pathname + url.search + window.location.hash);
      }
      return next;
    });
  };

  // Deep-linkable sections — the same four the nav and bottom tab bar
  // already jump between. Keeps the URL in sync with scroll position so a
  // link like /#projects lands the visitor straight on that section instead
  // of always starting from the top.
  const TAB_TO_ID = {
    story: 'section-hero',
    projects: 'section-projects',
    personal: 'section-personal',
    contact: 'section-contact',
  };

  const syncHash = (tab) => {
    if (typeof window === 'undefined' || lastHashRef.current === tab) return;
    lastHashRef.current = tab;
    const newHash = `#${tab}`;
    if (window.location.hash !== newHash) {
      window.history.replaceState(null, '', newHash);
    }
  };

  // Handle browser back/forward and path updates
  const handleLocationChange = useCallback(() => {
    setCurrentRoute(getInitialRoute());
  }, []);

  useEffect(() => {
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, [handleLocationChange]);

  const navigateTo = (newPath) => {
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', newPath);
      setCurrentRoute(getInitialRoute());
    }
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const isScrolled = currentY >= 60;
      setNavScrolled(isScrolled);
      setShowScrollTop(currentY > 400);

      // Auto-collapse when scrolling back up to absolute top
      if (!isScrolled) {
        setNavExpandedByUser(false);
      }

      // Update active bottom tab based on scroll position — these section
      // ids only exist in the full story, not in Quick View.
      if (viewMode === 'story') {
        const sections = [
          { id: 'section-hero', tab: 'story' },
          { id: 'section-projects', tab: 'projects' },
          { id: 'section-personal', tab: 'personal' },
          { id: 'section-contact', tab: 'contact' },
        ];
        let current = 'story';
        for (const s of sections) {
          const el = document.getElementById(s.id);
          if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.6) {
            current = s.tab;
          }
        }
        setActiveTab(current);
        syncHash(current);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewMode]);

  // Track viewport width
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Keyboard navigation — J/K or Arrow Down/Up jump between the four major
  // sections, mirroring the mobile bottom tab bar. Only active on the home
  // route: the standalone Sudoku page and the embedded playable games (which
  // may use arrow keys of their own) are left alone, and any typing in a
  // form field is never intercepted.
  useEffect(() => {
    if (currentRoute !== 'home' || viewMode !== 'story') return undefined;

    const SECTION_ORDER = ['story', 'projects', 'personal', 'contact'];

    const handleKeyDown = (e) => {
      const target = e.target;
      const isEditable =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if (isEditable) return;

      let direction = 0;
      if (e.key === 'ArrowDown' || e.key === 'j' || e.key === 'J') direction = 1;
      else if (e.key === 'ArrowUp' || e.key === 'k' || e.key === 'K') direction = -1;
      else return;

      e.preventDefault();
      const idx = SECTION_ORDER.indexOf(activeTab);
      const nextIdx = Math.min(SECTION_ORDER.length - 1, Math.max(0, idx + direction));
      const nextTab = SECTION_ORDER[nextIdx];
      scrollToSection(TAB_TO_ID[nextTab], nextTab);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentRoute, activeTab, viewMode]);

  // Scroll to section by id
  const scrollToSection = (id, tab) => {
    if (tab) {
      setActiveTab(tab);
      syncHash(tab);
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // On first load — jump straight to a deep-linked section (e.g. a shared
  // /#projects link) once the intro overlay has resolved and the story's
  // pinned sections have their final layout. Runs once, after the intro.
  const handleIntroComplete = useCallback(() => {
    if (typeof window === 'undefined') return;
    const hash = window.location.hash.replace('#', '');
    const id = TAB_TO_ID[hash];
    if (!id) return;
    // Two rAFs so ScrollTrigger's pin spacers (added on mount) have settled.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'auto', block: 'start' });
          setActiveTab(hash);
          lastHashRef.current = hash;
        }
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // On desktop — collapse when scrolled & user hasn't expanded
  const isCollapsed = navScrolled && !navExpandedByUser;

  // If visiting /sudoku directly or navigated there
  if (currentRoute === 'sudoku') {
    return <SudokuPage onNavigateHome={() => navigateTo('/')} />;
  }

  return (
    <div className="App">

      {/* ─── TOP NAVBAR — desktop only (hidden on mobile ≤768px) ─── */}
      {!isMobile && (
        <nav
          className={`navbar${navScrolled ? ' navbar--scrolled' : ''}${isCollapsed ? ' navbar--collapsed' : ' navbar--expanded'}`}
          onClick={isCollapsed ? () => setNavExpandedByUser(true) : undefined}
        >
          <div className="nav-container">
            <div
              className="logo"
              onClick={(e) => {
                if (!isCollapsed) {
                  e.stopPropagation();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
            >
              <FiTerminal className="logo-icon" />
              <span className="logo-text"><span className="logo-gold">Shawaiz</span> Ali</span>
            </div>

            <div className="nav-right-wrapper">
              {/* Expanded items */}
              <div className={`nav-right-group${isCollapsed ? ' nav-right-group--hidden' : ''}`}>
                {viewMode === 'story' && (
                  <ul className="nav-menu">
                    <li><button onClick={(e) => { e.stopPropagation(); scrollToSection('section-hero'); }}>Story</button></li>
                    <li><button onClick={(e) => { e.stopPropagation(); scrollToSection('section-projects'); }}>Projects</button></li>
                    <li><button onClick={(e) => { e.stopPropagation(); scrollToSection('section-personal'); }}>Personal</button></li>
                    <li><button onClick={(e) => { e.stopPropagation(); scrollToSection('section-contact'); }}>Contact</button></li>
                  </ul>
                )}
                <button
                  className="nav-viewmode-btn font-mono"
                  onClick={(e) => { e.stopPropagation(); toggleViewMode(); }}
                  title={viewMode === 'story' ? 'Switch to condensed recruiter view' : 'Switch to full cinematic story'}
                >
                  {viewMode === 'story' ? <FiZap /> : <FiFilm />}
                  <span>{viewMode === 'story' ? 'Quick View' : 'Full Story'}</span>
                </button>
                {viewMode === 'story' && (
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-resume-btn font-mono"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FiDownload />
                    <span>Resume</span>
                  </a>
                )}
                {navScrolled && (
                  <button
                    className="nav-close-btn"
                    onClick={(e) => { e.stopPropagation(); setNavExpandedByUser(false); }}
                    title="Collapse Menu"
                  >
                    <FiX />
                  </button>
                )}
              </div>

              {/* Collapsed MENU button */}
              <button
                className={`nav-collapsed-btn font-mono${isCollapsed ? ' nav-collapsed-btn--visible' : ''}`}
                onClick={(e) => { e.stopPropagation(); setNavExpandedByUser(true); }}
                title="Expand Menu"
              >
                <span>MENU</span>
                <FiMenu className="nav-menu-icon" />
              </button>
            </div>
          </div>
        </nav>
      )}

      {/* ─── MOBILE TOP BAR — clean minimal logo + CV link ─── */}
      {isMobile && (
        <div className="mobile-topbar">
          <div className="mobile-topbar-inner">
            <div
              className="mobile-logo"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <FiTerminal className="logo-icon" />
              <span className="logo-text"><span className="logo-gold">Shawaiz</span> Ali</span>
            </div>
            <div className="mobile-topbar-actions">
              <button
                className="mobile-viewmode-btn font-mono"
                onClick={toggleViewMode}
                title={viewMode === 'story' ? 'Switch to condensed recruiter view' : 'Switch to full cinematic story'}
              >
                {viewMode === 'story' ? <FiZap size={13} /> : <FiFilm size={13} />}
                <span>{viewMode === 'story' ? 'Quick' : 'Story'}</span>
              </button>
              {viewMode === 'story' && (
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mobile-resume-btn font-mono"
                >
                  <FiDownload size={14} />
                  <span>CV</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <main className="main-content--cinematic">
        {viewMode === 'quick' ? (
          <QuickView onSwitchToStory={toggleViewMode} />
        ) : (
          <StoryContainer
            theme="dark"
            onNavigateToSudoku={() => navigateTo('/sudoku')}
            onIntroComplete={handleIntroComplete}
          />
        )}
      </main>

      {/* ─── MOBILE BOTTOM TAB BAR — native app feel (story mode only; Quick
          View is a plain single page with its own back-to-story button) ─── */}
      {isMobile && viewMode === 'story' && (
        <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
          <button
            className={`mobile-tab${activeTab === 'story' ? ' mobile-tab--active' : ''}`}
            onClick={() => scrollToSection('section-hero', 'story')}
          >
            <FiBookOpen className="mobile-tab-icon" />
            <span className="mobile-tab-label">Story</span>
          </button>
          <button
            className={`mobile-tab${activeTab === 'projects' ? ' mobile-tab--active' : ''}`}
            onClick={() => scrollToSection('section-projects', 'projects')}
          >
            <FiCode className="mobile-tab-icon" />
            <span className="mobile-tab-label">Projects</span>
          </button>
          <button
            className={`mobile-tab${activeTab === 'personal' ? ' mobile-tab--active' : ''}`}
            onClick={() => scrollToSection('section-personal', 'personal')}
          >
            <FiHeart className="mobile-tab-icon" />
            <span className="mobile-tab-label">Personal</span>
          </button>
          <button
            className={`mobile-tab${activeTab === 'contact' ? ' mobile-tab--active' : ''}`}
            onClick={() => scrollToSection('section-contact', 'contact')}
          >
            <FiMail className="mobile-tab-icon" />
            <span className="mobile-tab-label">Contact</span>
          </button>
        </nav>
      )}

      {/* Floating Scroll to Top — desktop only */}
      {showScrollTop && !isMobile && (
        <button
          className={`scroll-to-top-btn font-mono${showScrollTop ? ' visible' : ''}`}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          title="Scroll to top"
          aria-label="Scroll to top"
        >
          <FiChevronUp className="scroll-top-icon" />
          <span className="scroll-top-text">TOP</span>
        </button>
      )}

      <footer className="footer">
        <p>© 2026 Shawaiz Ali Rehman — Mobile &amp; Software Engineer</p>
      </footer>
    </div>
  );
}

export default App;

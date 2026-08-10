import React, { useState, useEffect } from 'react';
import './App.css';
import './styles/design-system.css';
import StoryContainer from './components/StoryContainer';
import { FiDownload, FiTerminal, FiChevronUp, FiMenu, FiX } from 'react-icons/fi';

function App() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [navExpandedByUser, setNavExpandedByUser] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' && window.innerWidth <= 480
  );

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
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track viewport width to force mobile nav collapse
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 480);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll to section by id — works with GSAP-pinned sections
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // On mobile (≤480px), always force collapsed pill — never show expanded bar
  const isCollapsed = isMobile ? !navExpandedByUser : (navScrolled && !navExpandedByUser);

  return (
    <div className="App">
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
              <ul className="nav-menu">
                <li>
                  <button onClick={(e) => { e.stopPropagation(); scrollToSection('section-hero'); }}>
                    Story
                  </button>
                </li>
                <li>
                  <button onClick={(e) => { e.stopPropagation(); scrollToSection('section-projects'); }}>
                    Projects
                  </button>
                </li>
                <li>
                  <button onClick={(e) => { e.stopPropagation(); scrollToSection('section-personal'); }}>
                    Personal
                  </button>
                </li>
                <li>
                  <button onClick={(e) => { e.stopPropagation(); scrollToSection('section-contact'); }}>
                    Contact
                  </button>
                </li>
              </ul>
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
              {navScrolled && (
                <button
                  className="nav-close-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setNavExpandedByUser(false);
                  }}
                  title="Collapse Menu"
                >
                  <FiX />
                </button>
              )}
            </div>

            {/* Collapsed MENU button */}
            <button
              className={`nav-collapsed-btn font-mono${isCollapsed ? ' nav-collapsed-btn--visible' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                setNavExpandedByUser(true);
              }}
              title="Expand Menu"
            >
              <span>MENU</span>
              <FiMenu className="nav-menu-icon" />
            </button>
          </div>
        </div>
      </nav>

      <main className="main-content--cinematic">
        <StoryContainer theme="dark" />
      </main>

      {/* Floating Scroll to Top Button */}
      {showScrollTop && (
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
        <p>© 2026 Shawaiz Ali Rehman — Mobile & Software Engineer</p>
      </footer>
    </div>
  );
}

export default App;

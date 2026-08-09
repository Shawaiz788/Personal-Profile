import React, { useState, useEffect } from 'react';
import './App.css';
import './styles/design-system.css';
import StoryContainer from './components/StoryContainer';
import { FiDownload, FiTerminal, FiChevronUp, FiMenu, FiX } from 'react-icons/fi';

function App() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [navExpandedByUser, setNavExpandedByUser] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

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

  // Scroll to section by id — works with GSAP-pinned sections
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isCollapsed = navScrolled && !navExpandedByUser;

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

          {isCollapsed ? (
            <button
              className="nav-collapsed-btn font-mono"
              onClick={(e) => {
                e.stopPropagation();
                setNavExpandedByUser(true);
              }}
              title="Expand Menu"
            >
              <span>MENU</span>
              <FiMenu className="nav-menu-icon" />
            </button>
          ) : (
            <div className="nav-right-group">
              <ul className="nav-menu">
                <li>
                  <button onClick={() => scrollToSection('section-hero')}>
                    Story
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('section-projects')}>
                    Projects
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('section-personal')}>
                    Personal
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('section-contact')}>
                    Contact
                  </button>
                </li>
              </ul>
              <a
                href="/resume.pdf"
                download="Shawaiz_Ali_Resume.pdf"
                className="nav-resume-btn"
                title="Download PDF Resume"
              >
                <FiDownload /> Resume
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
          )}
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

import React, { useState, useEffect } from 'react';
import './App.css';
import './styles/design-system.css';
import StoryContainer from './components/StoryContainer';
import { FiSun, FiMoon, FiDownload, FiTerminal } from 'react-icons/fi';

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio_theme') || 'dark';
  });
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio_theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Scroll to section by id — works with GSAP-pinned sections
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="App">
      <nav className={`navbar${navScrolled ? ' navbar--scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <FiTerminal className="logo-icon" />
            Shawaiz Ali
          </div>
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
            <button
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <FiSun /> : <FiMoon />}
            </button>
          </div>
        </div>
      </nav>

      <main className="main-content--cinematic">
        <StoryContainer theme={theme} />
      </main>

      <footer className="footer">
        <p>© 2026 Shawaiz Ali Rehman — Mobile & Software Engineer</p>
      </footer>
    </div>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import './App.css';
import './styles/design-system.css';
import StoryContainer from './components/StoryContainer';
import { FiDownload, FiTerminal } from 'react-icons/fi';

function App() {
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 60);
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

  return (
    <div className="App">
      <nav className={`navbar${navScrolled ? ' navbar--scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <FiTerminal className="logo-icon" />
            <span className="logo-text"><span className="logo-gold">Shawaiz</span> Ali</span>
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
          </div>
        </div>
      </nav>

      <main className="main-content--cinematic">
        <StoryContainer theme="dark" />
      </main>

      <footer className="footer">
        <p>© 2026 Shawaiz Ali Rehman — Mobile & Software Engineer</p>
      </footer>
    </div>
  );
}

export default App;

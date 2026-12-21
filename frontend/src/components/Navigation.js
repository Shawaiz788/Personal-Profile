import useJourney from '../hooks/useJourney';
import React, { useState, useRef } from 'react';
import { FiDownload, FiMenu, FiX } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';
export const chapters = [
  ['story', 'The builder'],
  ['machines', 'Before the code'],
  ['software', 'Finding software'],
  ['dream', 'The plan'],
  ['kumrat', 'Kumrat'],
  ['fast', 'Fifteen days'],
  ['building', 'Building again'],
  ['projects', 'Selected work'],
  ['personal', 'About me'],
  ['family', 'Why I build'],
  ['future', 'Looking ahead'],
  ['contact', 'Contact'],
];
export const pad = (n) => String(n).padStart(2, '0');
export function Resume() {
  return (
    <a href="/resume.pdf" download className="resume" aria-label="Download résumé">
      <span>Résumé</span>
      <FiDownload />
    </a>
  );
}
export function Chapter({ n, children, classes = '' }) {
  const [id, title] = chapters[n - 1];
  return (
    <section id={id} aria-label={title} data-chapter={n} className={classes}>
      {children}
    </section>
  );
}
export function Label({ n }) {
  return (
    <div className="mono label">
      {pad(n)} &nbsp;/&nbsp; {chapters[n - 1][1]}
    </div>
  );
}
export default function Navigation() {
  const picker = useRef(null);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState(1);
  useJourney(setActive, chapters);
  const index = (
    <dialog aria-label="Chapter index" className="index" ref={picker}>
      <div className="dialog-head">
        <strong>Chapters</strong>
        <button
          aria-label="Close chapter index"
          onClick={() => picker.current.close()}
        >
          <FiX />
        </button>
      </div>
      {chapters.map(([id, title], i) => (
        <a key={id} href={'#' + id} onClick={() => picker.current.close()}>
          <span className="mono">{pad(i + 1)}</span>
          {title}
        </a>
      ))}
    </dialog>
  );
  const group = active < 8 ? 1 : active < 9 ? 8 : active < 12 ? 9 : 12;
  return (
    <header
      className={'mast ' + (active > 1 ? 'solid' : '')}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && menu) {
          setMenu(false);
          document.querySelector('.menu').focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false);
      }}
    >
      <a className="brand" href="#story" onClick={() => setMenu(false)}>
        <img src="/favicon.svg" alt="" width="40" height="40" />
        Shawaiz Ali Rehman
      </a>
      <nav id="main-nav" aria-label="Portfolio" className={menu ? 'open' : ''}>
        {['Story', 'Work', 'About', 'Contact'].map((text, i) => {
          const n = [1, 8, 9, 12][i];
          return (
            <a
              key={text}
              onClick={() => setMenu(false)}
              href={'#' + chapters[n - 1][0]}
              aria-current={group === n ? 'location' : undefined}
            >
              {text}
            </a>
          );
        })}
      </nav>
      <div className="tools">
        {active > 1 && (
          <button
            className="mono count"
            onClick={() => picker.current.showModal()}
            aria-label={pad(active) + ' / 12 Open chapter index'}
          >
            {pad(active)} / 12
          </button>
        )}
        <ThemeToggle />
        <Resume />
        <button
          className="menu"
          aria-expanded={menu}
          aria-label="Navigation"
          aria-controls="main-nav"
          onClick={() => {
            setMenu(!menu);
            if (!menu)
              requestAnimationFrame(() =>
                document.querySelector('#main-nav a').focus(),
              );
          }}
        >
          {menu ? <FiX /> : <FiMenu />}
        </button>
      </div>
      {index}
    </header>
  );
}

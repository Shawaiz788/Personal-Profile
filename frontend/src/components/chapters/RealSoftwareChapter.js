import React, { useState } from 'react';
import {
  FiArrowUpRight,
  FiSearch,
  FiPlay,
  FiDownload,
  FiArrowDownRight,
} from 'react-icons/fi';
import { Chapter, Label, pad } from '../Navigation';
import { flagshipProjects, otherProjects } from '../../data/projects';
import ProjectDemoModal, { Sources } from '../ProjectDemoModal';
import { Marketplace, Music, Camera, TV } from '../Exhibits';
import '../../styles/work.css';
const categories = [
  'Mobile',
  'Android',
  'React Native',
  'Web',
  'AI',
  'Backend',
  'Systems',
  'C++',
  'Assembly',
  'Games',
];
const projects = [...flagshipProjects, ...otherProjects];
const tags = {
  kaamkarwao: ['Mobile', 'React Native'],
  'music-streaming': ['Mobile', 'Android'],
  'rn-camera': ['Mobile', 'React Native'],
  'firetv-podcast': ['React Native', 'Android', 'Web'],
  'neem-bert-hakeem': ['AI', 'Backend'],
  friendsly: ['Web', 'Backend'],
  codeack: ['Web', 'Backend'],
  restaurant: ['Web', 'Backend'],
  sudoku: ['Assembly', 'Systems', 'Games'],
  bingo: ['Games', 'Systems', 'C++'],
  'bank-cpp': ['C++', 'Systems'],
  'fitness-cpp': ['C++', 'Systems'],
};
const exhibits = [Marketplace, Music, Camera, TV];
function Directory({ open }) {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const results = projects.filter(
    (p) =>
      (filter === 'All' || tags[p.id].includes(filter)) &&
      [
        p.title,
        p.desc,
        p.tagline,
        p.category,
        ...tags[p.id],
        ...p.tech,
        ...(p.highlights || []),
      ]
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  return (
    <div id="directory">
      <div className="search">
        <h3>
          Project index <sup aria-live="polite">{pad(results.length)}</sup>
        </h3>
        <label>
          <FiSearch />
          <input
            type="search"
            aria-label="Search projects"
            placeholder="Search projects or tools"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <div className="filters">
        {['All', ...categories].map((c) => (
          <button
            key={c}
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="results">
        {results.map((p) => (
          <div className="record" key={p.id}>
            <button onClick={() => open(p)}>
              <strong>{p.title}</strong>
              <span>{p.tagline}</span>
              <small>
                {p.playable ? 'Play' : p.videoUrl ? 'Demo' : 'Details'}{' '}
                <FiArrowUpRight />
              </small>
            </button>
            {p.visual ? (
              <a aria-label={'Case study for ' + p.title} href={'#' + p.id}>
                Case study <FiArrowDownRight />
              </a>
            ) : (
              <Sources project={p} />
            )}
          </div>
        ))}
        {!results.length && (
          <p role="status">
            No matches.{' '}
            <button
              className="link"
              onClick={() => {
                setFilter('All');
                setQuery('');
              }}
            >
              Clear filters
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
function Skills() {
  const skills = [
    [
      'Mobile',
      'React Native, Android, Java, Expo, VisionCamera, Fire TV, VegaOS',
      'rn-camera',
      'Camera controls',
    ],
    [
      'Web',
      'React, Next.js, JavaScript, TypeScript, HTML, CSS, Tailwind',
      'directory',
      'Web projects',
    ],
    [
      'Backend & AI',
      'Node.js, Express, Python, BERT, NLP, PostgreSQL, Supabase, Firebase',
      'directory',
      'Research and APIs',
    ],
    [
      'Systems & tools',
      'C++, C, x86 Assembly, Git, GitHub, Android SDK',
      'play',
      'Playable projects',
    ],
  ];
  return (
    <div className="wrap stack skills">
      <h3>I like working across layers.</h3>
      {skills.map(([title, tools, id, example]) => (
        <details key={title}>
          <summary>{title}</summary>
          <p>{tools}</p>
          <a className="link" href={'#' + id}>
            {example} ↓
          </a>
        </details>
      ))}
    </div>
  );
}
export default function Work() {
  const [active, open] = useState(null);
  return (
    <Chapter n={8} classes="work">
      <div className="wrap overview">
        <div className="split">
          <div className="stack">
            <Label n={8} />
            <h2>Shawaiz Ali Rehman</h2>
            <p>
              I’m a mobile and software engineer in Lahore. I study computer
              science at FAST-NUCES and build apps with Android and React
              Native.
            </p>
            <p>
              I have React Native internship experience and I’m open to mobile
              and full-stack roles.
            </p>
            <div className="actions">
              <a className="link" href="mailto:shawaizali788@gmail.com">
                Email me <FiArrowUpRight />
              </a>
              <a className="link" href="https://github.com/Shawaiz788">
                GitHub <FiArrowUpRight />
              </a>
              <a className="link" download href="/resume.pdf">
                Résumé <FiDownload />
              </a>
            </div>
          </div>
          <aside className="feature dark" aria-label="Featured project">
            <div>
              <div className="mono">React Native / Expo</div>
              <h3>KaamKarwao</h3>
              <p>
                See a customer post a job and a worker bid on it, side by side.
              </p>
              <button
                className="link"
                onClick={() => open(flagshipProjects[0])}
              >
                <FiPlay /> Watch demo
              </button>
            </div>
            <img
              src="/assets/kaam30.webp"
              alt="Task status and worker bids"
              loading="lazy"
              width="900"
              height="900"
            />
          </aside>
        </div>
        <Directory open={open} />
      </div>
      {flagshipProjects.map((p, i) => {
        const Exhibit = exhibits[i];
        return (
          <article
            id={p.id}
            key={p.id}
            className={'exhibit wrap ' + p.visual + (i % 2 ? '' : ' dark')}
          >
            <div className="case-head">
              <div className="mono">
                Case study &nbsp; / &nbsp; {pad(i + 1)}
              </div>
              <a href="#directory">Project index ↑</a>
            </div>
            <h3>{p.title}</h3>
            <Exhibit />
            <div className="actions">
              {p.videoUrl && (
                <button className="btn" onClick={() => open(p)}>
                  <FiPlay /> Watch demo
                </button>
              )}
              <Sources project={p} />
              {!p.videoUrl && (
                <button className="link" onClick={() => open(p)}>
                  Technical details
                </button>
              )}
            </div>
          </article>
        );
      })}
      <div className="wrap dark stack" id="play">
        <h2>Some things are easier to explain if you play them.</h2>
        <p>
          I wrote Sudoku in x86 Assembly and Bingo in C++. Here you can try the
          puzzles on a phone or share a screen for a two-player match.
        </p>
        <div className="actions">
          {otherProjects
            .filter((p) => p.playable)
            .map((p) => (
              <button className="btn" key={p.id} onClick={() => open(p)}>
                <FiPlay /> Play {p.id === 'bingo' ? 'Bingo' : 'Sudoku'}
              </button>
            ))}
        </div>
      </div>
      <Skills />
      {active && (
        <ProjectDemoModal project={active} onClose={() => open(null)} />
      )}
    </Chapter>
  );
}

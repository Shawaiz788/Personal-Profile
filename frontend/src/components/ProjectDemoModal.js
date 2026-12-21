import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { FiX, FiArrowUpRight, FiDownload } from 'react-icons/fi';
import '../styles/games.css';
import { Music } from './Exhibits';
const Bingo = lazy(() => import('../pages/BingoGame'));
const Sudoku = lazy(() => import('../pages/SudokuGame'));
export function Sources({ project: p }) {
  return (
    <>
      {p.repo && (
        <a className="link" href={p.repo} target="_blank" rel="noreferrer">
          GitHub <FiArrowUpRight />
        </a>
      )}
      {p.downloadLink && (
        <a className="link" href={p.downloadLink} download>
          {p.downloadLabel} <FiDownload />
        </a>
      )}
    </>
  );
}
const poster = { kaam: 30, camera: 43, tv: 0 };
const pipeline = ['Question', 'NLP', 'BERT', 'Medical QA', 'Response'];
const explanations = [
  'Start with a question in ordinary language.',
  'Prepare the text for the model.',
  'Use the fine-tuned transformer to interpret the question in context.',
  'Apply the question-answering model to the medical query.',
  'Return the result to the app. This was a research project.',
];
function Experiment({ id }) {
  const [selection, choose] = useState(0);
  const [answer, setAnswer] = useState('');
  const [booked, book] = useState([]);
  if (id === 'neem-bert-hakeem')
    return (
      <div className="stack">
        <div className="filters">
          {pipeline.map((s, i) => (
            <button
              key={s}
              aria-pressed={i === selection}
              onClick={() => choose(i)}
            >
              {s}
            </button>
          ))}
        </div>
        <p>{explanations[selection]}</p>
      </div>
    );
  if (id === 'friendsly')
    return (
      <div className="stack">
        <div className="radar">
          <span style={{ width: 30 + selection * 30 + '%' }} />
          {['Music', 'Travel', 'Code'].map((t, i) => (
            <b key={t} style={{ opacity: i <= selection ? 1 : 0.3 }}>
              {t}
            </b>
          ))}
        </div>
        <label>
          Sample matching radius{' '}
          <input
            type="range"
            min="0"
            max="2"
            value={selection}
            onChange={(e) => choose(+e.target.value)}
          />
        </label>
        <p>
          Widen the circle to include more shared interests. This illustration
          uses no location data.
        </p>
      </div>
    );
  if (id === 'codeack')
    return (
      <div className="stack">
        <h3>Sample test</h3>
        <code>sum([3, 5, 8])</code>
        <label>
          {' '}
          Your output{' '}
          <input type="number" onChange={(e) => setAnswer(e.target.value)} />
        </label>
        <p role="status">
          {answer === ''
            ? 'Enter the sum to test your answer.'
            : Number(answer) === 16
              ? 'Passed · 1 of 1'
              : 'Failed · expected 16'}
        </p>
      </div>
    );
  if (id === 'restaurant')
    return (
      <div className="stack">
        <h3>Table for two</h3>
        <p>Try a sample reservation. Each booked slot becomes unavailable.</p>
        <div className="actions">
          {['6 pm', '7 pm', '8 pm'].map((t) => (
            <button
              className="btn"
              key={t}
              disabled={booked.includes(t)}
              onClick={() => book([...booked, t])}
            >
              {t} {booked.includes(t) ? '· Booked' : ''}
            </button>
          ))}
        </div>
        <button className="link" onClick={() => book([])}>
          Reset availability
        </button>
      </div>
    );
  return null;
}
export default function ProjectDemoModal({ project: p, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    const el = dialog.current;
    el.showModal();
    return () => el.close();
  }, []);
  const Game = p.id === 'bingo' ? Bingo : Sudoku;
  return (
    <dialog ref={dialog} aria-labelledby="case-title" onCancel={onClose}>
      <div className="dialog-head">
        <div className="mono">Shawaiz Ali Rehman &nbsp; / &nbsp; Work</div>
        <button onClick={onClose} aria-label="Close">
          <FiX />
        </button>
      </div>
      <div className={'presentation ' + (p.playable ? 'game' : 'split')}>
        <div className="stack">
          <h2 id="case-title">{p.title}</h2>
          <p>{p.desc}</p>
          {p.highlights && (
            <ul>
              {p.highlights.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
          <div className="mono">{p.tech.join(' / ')}</div>
          <div className="actions">
            {p.id !== 'sudoku' && <Sources project={p} />}
            {p.id === 'sudoku' && (
              <a className="link" href="/sudoku">
                Standalone game ↗
              </a>
            )}
            {p.videoUrl && (
              <a
                className="link"
                href={p.videoUrl}
                target="_blank"
                rel="noreferrer"
              >
                Original video ↗
              </a>
            )}
          </div>
        </div>
        {p.videoUrl ? (
          <video
            controls
            autoPlay
            muted
            playsInline
            poster={'/assets/' + p.visual + poster[p.visual] + '.webp'}
            className={p.visual}
            src={'/assets/' + p.visual + '.mp4'}
            aria-label={p.title + ' walkthrough'}
          />
        ) : p.visual === 'audio' ? (
          <Music playerOnly />
        ) : p.playable ? (
          <Suspense fallback="Loading game…">
            <Game />
          </Suspense>
        ) : (
          <Experiment id={p.id} />
        )}
      </div>
    </dialog>
  );
}

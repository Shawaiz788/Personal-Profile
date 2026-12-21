import React, { useState, useEffect, useRef } from 'react';
import {
  FiSkipBack,
  FiSkipForward,
  FiPlay,
  FiPause,
  FiZap,
  FiArrowLeft,
  FiArrowRight,
} from 'react-icons/fi';

const sequence = [
  [
    2,
    'Choose a location',
    'SecureStore keeps the session available after sign-in. Leaflet and OpenStreetMap let the customer pinpoint where the job needs to happen.',
  ],
  [
    10,
    'Describe the job',
    'The customer picks a service and adds details. A worker on the other side has to be able to understand the task before quoting a price.',
  ],
  [
    22,
    'Find available workers',
    'Once the customer posts a task, the backend can surface it to providers who are looking for work.',
  ],
  [
    30,
    'Compare live bids',
    'An offer on one phone becomes a choice on another. I used TanStack Query for server state and MMKV for fast local storage.',
  ],
  [
    38,
    'Accept and coordinate',
    'Accepting a bid changes the job status. From there, customer and worker can talk in chat. The system also tracks earnings and exposes 17 admin modules.',
  ],
];
export function Marketplace() {
  const [step, select] = useState(0);
  const refs = useRef([]);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) select(+e.target.dataset.index);
      },
      { rootMargin: '-44% 0px -44% 0px' },
    );
    refs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <p>
        This was the project where building started feeling real. A customer and
        a worker are looking at different screens. What happens when one of them
        taps “Accept”?
      </p>
      <div className="flow split">
        <div className="pin">
          <figure>
            <div className="pair">
              {sequence.map(([t, title], i) => (
                <img
                  key={t}
                  src={'/assets/kaam' + t + '.webp'}
                  alt={title + ' on the customer and provider apps'}
                  width="900"
                  height="900"
                  loading="lazy"
                  aria-hidden={step !== i}
                  className={step === i ? 'show' : ''}
                />
              ))}
            </div>
            <figcaption className="mono">
              Customer <span key={step} /> Worker
            </figcaption>
          </figure>
        </div>
        <div>
          {sequence.map(([t, title, description], i) => (
            <div
              className="step"
              key={t}
              data-index={i}
              ref={(el) => (refs.current[i] = el)}
            >
              <button
                aria-pressed={step === i}
                onClick={() => {
                  select(i);
                  refs.current[i].scrollIntoView({ block: 'center' });
                }}
              >
                {title}
              </button>
              <p>{description}</p>
              <img
                src={'/assets/kaam' + t + '.webp'}
                alt={title + ' on both phones'}
                width="900"
                height="900"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
const tracks = ['Kumrat', 'Lahore', 'First flight'];
export function Music({ playerOnly = false }) {
  const [song, setSong] = useState(0);
  const [playing, play] = useState(false);
  const [elapsed, seek] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => seek((t) => (t + 1) % 61), 1000);
    const observer = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) play(false);
    });
    observer.observe(ref.current);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [playing]);
  function skip(d) {
    setSong((song + d + tracks.length) % tracks.length);
    seek(0);
  }
  return (
    <div className={playerOnly ? 'preview' : 'split'}>
      {!playerOnly && (
        <div className="stack">
          <h4>What keeps the song playing when you leave a screen?</h4>
          <p>
            In my Spotify clone, the Java fragments handle navigation. A shared
            PlayerManager owns the Media3 ExoPlayer instance so playback
            survives a screen change.
          </p>
          <p>
            Firebase serves the catalog. SQLite caches data offline, and AudD
            identifies music playing nearby.
          </p>
        </div>
      )}
      <div className="player dark" ref={ref}>
        <div className="mono">Player prototype · silent</div>
        <div className={'cover track' + song}>
          <img
            src={
              song === 2 ? '/assets/airplane-800.webp' : '/assets/astro.webp'
            }
            alt=""
            loading="lazy"
          />
        </div>
        <strong>{tracks[song]}</strong>
        <input
          aria-label="Track position"
          type="range"
          min={0}
          max={60}
          value={elapsed}
          onChange={(e) => seek(+e.target.value)}
        />
        <div className="actions">
          <button aria-label="Previous track" onClick={() => skip(-1)}>
            <FiSkipBack />
          </button>
          <button
            aria-label={playing ? 'Pause' : 'Play'}
            onClick={() => play(!playing)}
          >
            {playing ? <FiPause /> : <FiPlay />}
          </button>
          <button aria-label="Next track" onClick={() => skip(1)}>
            <FiSkipForward />
          </button>
        </div>
      </div>
    </div>
  );
}
export function Camera() {
  const [zoom, setZoom] = useState(null),
    [light, setLight] = useState(1),
    [torch, setTorch] = useState(false);
  return (
    <div className="split" data-scene="enter">
      <div
        className="viewfinder"
        style={{ '--brightness': light + (torch ? 0.55 : 0), '--zoom': zoom }}
      >
        <img
          src="/assets/astro.webp"
          alt="Kumrat landscape used to simulate zoom and exposure"
          loading="lazy"
        />
        <div className="zoom">
          {[1, 2, 3, 5].map((n) => (
            <button
              key={n}
              aria-pressed={zoom === n}
              onClick={() => setZoom(n)}
            >
              {n}×
            </button>
          ))}
        </div>
        <label>
          Exposure
          <input
            aria-label="Exposure"
            type="range"
            min=".5"
            max="2"
            step=".1"
            value={light}
            onChange={(e) => setLight(+e.target.value)}
          />
        </label>
        <button
          className="torch"
          aria-pressed={torch}
          aria-label="Torch"
          onClick={() => setTorch(!torch)}
        >
          <FiZap />
        </button>
      </div>
      <div className="stack">
        <h4>Keeping the preview fast</h4>
        <p>
          VisionCamera v4 handles the live image while a curved zoom control
          moves between 1× and 5×. I added exposure compensation, a torch and
          gallery sync through Expo Media Library.
        </p>
        <p>
          Try the controls on my Kumrat photo here, or watch the recording to
          see the real camera in use.
        </p>
      </div>
    </div>
  );
}
const podcasts = ['Technology', 'Science', 'Travel'];
export function TV() {
  const [focus, setFocus] = useState(0);
  const move = (n) => setFocus((v) => (v + n + 3) % 3);
  return (
    <div className="stack">
      <p>
        On a TV there’s no tap. I had to decide where focus would land after
        each press of the remote. A Yarn monorepo let me share search and audio
        playback across Fire TV, VegaOS and the web.
      </p>
      <div
        className="television dark"
        onKeyDown={(e) => {
          if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
            e.preventDefault();
            move(e.key === 'ArrowRight' ? 1 : -1);
          }
        }}
      >
        <div className="mono">D-pad prototype · Use ← →</div>
        <div className="channels">
          {podcasts.map((name, i) => (
            <button
              key={name}
              aria-pressed={focus === i}
              onClick={() => setFocus(i)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="actions">
          <button aria-label="Move left" onClick={() => move(-1)}>
            <FiArrowLeft />
          </button>
          <span aria-live="polite">{podcasts[focus]}</span>
          <button aria-label="Move right" onClick={() => move(1)}>
            <FiArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}

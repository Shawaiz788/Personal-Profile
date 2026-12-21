import React from 'react';
import { FiArrowDown, FiArrowDownRight, FiArrowUpRight } from 'react-icons/fi';
import { Chapter, chapters, pad } from '../Navigation';
export default function HeroChapter() {
  return (
    <Chapter n={1} classes="opening paper">
      <div className="hero" data-scene="enter">
        <div className="lead">
          <div className="mono role">Mobile &amp; Software Engineer</div>
          <h1>
            I’ve always
            <br />
            <span>liked building</span>
            <br />
            <span>
              things<em>.</em>
            </span>
          </h1>
          <p>
            It started with remote-controlled planes. Now I build mobile apps
            and the systems behind them in Lahore, Pakistan.
          </p>
          <div className="actions">
            <a className="btn" href="#projects">
              Explore my work <FiArrowUpRight />
            </a>
            <a className="link" href="#machines">
              Read my story <FiArrowDownRight />
            </a>
          </div>
        </div>
        <figure className="aircraft">
          <img
            alt="Ink cutaway illustration of an orange-tipped, ribbed RC airplane"
            src="/assets/airplane-1600.webp"
            srcSet="/assets/airplane-800.webp 800w, /assets/airplane-1600.webp 1600w"
            sizes="(max-width:760px) 92vw, 53vw"
            width="1600"
            height="1067"
          />
          <figcaption className="mono">
            Fig. 01 &nbsp; / &nbsp; RC airplane
          </figcaption>
        </figure>
        <div className="deck mono">
          <a href="#machines">
            <FiArrowDown /> Scroll to explore
          </a>
          <button
            className="mono picker"
            onClick={() => document.querySelector('dialog.index').showModal()}
          >
            Chapters &nbsp; 01 / 12
          </button>
          <div className="ticks">
            <b>01</b>
            {chapters.map(([id, title]) => (
              <a href={'#' + id} aria-label={title} key={id}>
                <span />
              </a>
            ))}
            {pad(chapters.length)}
          </div>
          <span>The builder</span>
        </div>
      </div>
    </Chapter>
  );
}

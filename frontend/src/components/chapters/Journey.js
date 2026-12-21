import React, { useState } from 'react';
import { Chapter, Label } from '../Navigation';
import '../../styles/journey.css';

function Bench() {
  return (
    <Chapter n={2} classes="bench wrap">
      <Label n={2} />
      <h2>My first machines ran on water.</h2>
      <div className="split">
        <figure className="paper" data-scene="enter">
          <svg
            viewBox="0 0 540 400"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            role="img"
            aria-label="Two syringe pistons connected by a water tube. Pushing one lifts the other."
          >
            <path d="M105 328q0 44 42 44h241q44 0 44-44" strokeWidth="14" />
            <path
              d="M105 328q0 44 42 44h241q44 0 44-44"
              stroke="var(--signal)"
              strokeWidth="10"
            />
            {[0, 1].map((i) => (
              <g key={i} transform={i ? 'translate(327 0)' : undefined}>
                <path d="M75 183v120h22v25h16v-25h22V183M62 183h86" />
                <path
                  d="M79 196h52v103H79Z"
                  fill="var(--signal)"
                  opacity=".35"
                  stroke="none"
                  style={{
                    transformOrigin: '105px 299px',
                    transform: i
                      ? 'scaleY(calc(.2 + var(--p)*.8))'
                      : 'scaleY(calc(1 - var(--p)*.8))',
                  }}
                />
                <g
                  style={{
                    transform: i
                      ? 'translateY(calc(82px - var(--p)*82px))'
                      : 'translateY(calc(var(--p)*82px))',
                  }}
                >
                  <path
                    d="M99 36h12v150H99zM69 27h72v9H69z"
                    fill="var(--paper)"
                  />
                  <path d="M77 186h56v10H77z" fill="currentColor" />
                </g>
                {Array.from({ length: 10 }, (_, n) => (
                  <path
                    key={n}
                    d={'M76 ' + (197 + n * 10) + 'h' + (n % 5 ? 10 : 22)}
                  />
                ))}
              </g>
            ))}
            <path
              strokeDasharray="4 6"
              strokeWidth="1"
              d="M20 304h495M105 0v396M432 0v396"
            />
            <path
              d="M44 82v60l-8-9m8 9 8-9M495 136V76l-8 9m8-9 8 9"
              stroke="var(--signal)"
              strokeWidth="4"
            />
          </svg>
          <figcaption className="mono">
            Fig. 02 &nbsp; / &nbsp; Hydraulic lift
          </figcaption>
        </figure>
        <div className="stack">
          <p>
            As a kid I connected syringes with pipes and filled them with water.
            Push one plunger down and the other would rise. I could make a
            machine move with my thumb.
          </p>
          <p>
            When I saw a YouTube video about electrolysis, watching it once
            wasn’t enough. I had to see the bubbles form in my own experiment.
          </p>
          <h3>Then I built something that flew.</h3>
          <p>
            Those remote-controlled airplanes were the next step. I didn’t have
            a name for what I liked doing yet. I just knew I wanted to find out
            how things worked by making them myself.
          </p>
        </div>
      </div>
    </Chapter>
  );
}
function Discovery() {
  const [chirps, setChirps] = useState(32);
  return (
    <Chapter n={3} classes="discovery dark wrap split">
      <div className="stack">
        <Label n={3} />
        <h2>It clicked on a phone.</h2>
        <p>
          At FAST, I tried web development and data science. I was still looking
          for that feeling I got when the plane lifted off.
        </p>
        <p>
          Then I took <strong>Software for Mobile Devices</strong>. I’d write
          Java, run it in an Android emulator and suddenly I had something I
          could put in someone’s hand.
        </p>
        <h3>Could I get the temperature from a cricket?</h3>
        <p>
          Well, I did the listening. You’d count the chirps in a short interval,
          type in a number, and the app would estimate the temperature. Try
          changing the count here.
        </p>
        <p>
          After that came a Spotify clone, a CV maker and an e-commerce app.
          Somewhere along the way, coursework started feeling like my own
          workshop again.
        </p>
        <a className="link" href="#music-streaming">
          Try the music player ↓
        </a>
      </div>
      <div className="pin">
        <div className="instrument">
          <div className="mono">Android &nbsp; / &nbsp; Java</div>
          <output htmlFor="chirps">{chirps + 40}°F</output>
          <div className="sound" aria-hidden="true">
            {Array.from({ length: 52 }, (_, i) => (
              <i
                key={i}
                style={{
                  height:
                    (i < chirps ? 20 + 75 * Math.sin(i * 1.7) ** 4 : 6) + '%',
                }}
              />
            ))}
          </div>
          <label htmlFor="chirps">{chirps} chirps in 14 seconds</label>
          <input
            id="chirps"
            type="range"
            min="1"
            max="52"
            value={chirps}
            onChange={(e) => setChirps(Number(e.target.value))}
          />
          <code>return chirps + 40;</code>
        </div>
      </div>
    </Chapter>
  );
}
const plan = [
  [
    'Beaconhouse College',
    'How I ended up at FAST is another story. I wanted to study in the US. First I had to earn a scholarship to make A-Levels affordable. I got it.',
  ],
  [
    'A-Levels',
    'I earned A*s and sent applications to several American universities.',
  ],
  [
    'Pace University',
    'I got in. My cousins were already studying there. I had a visa interview date and a tuition plan that included up to 20 hours a week of on-campus work. I could picture my life there.',
  ],
];
function Dream() {
  return (
    <Chapter n={4} classes="dream">
      <div className="wrap split">
        <div className="pin stack">
          <Label n={4} />
          <h2>I thought I was going to America.</h2>
        </div>
        <ol>
          {plan.map(([title, detail]) => (
            <li className="stack" key={title} data-scene="enter">
              <h3>{title}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="silence wrap stack">
        <h2>My visa was denied.</h2>
        <p>
          Then I saw the full cost of the first semester. There were charges I
          hadn’t planned for. Even if I could get another interview, I couldn’t
          make the numbers work.
        </p>
      </div>
    </Chapter>
  );
}
function Fast() {
  return (
    <Chapter n={6} classes="fast">
      <div className="wrap stack">
        <Label n={6} />
        <h2>I had fifteen days.</h2>
        <p>
          LUMS turned me down too. A friend had suggested I apply to FAST as a
          backup. The more I thought about the computer science students FAST
          was known for, the more I wanted to become one of them.
        </p>
        <p>Then I checked the date of the entrance test.</p>
      </div>
      <div className="countdown" data-scene="pin" data-steps="16">
        <div className="pin">
          <div className="days" aria-hidden="true" />
          <div className="meter" />
          <div className="count-copy">
            {[
              'The test covered matriculation material I needed to catch up on. Hashim Zia’s prep playlist had about 150 videos.',
              'I watched 11 or more videos a day, many an hour long. Taking notes was too slow. I took screenshots.',
              'Books. Past papers. A question I couldn’t solve. Back to the screenshots. Then the same question again.',
              'FAST. I got in.',
            ].map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </div>
      </div>
      <div className="wrap split">
        <h2>
          3.89 <small>/ 4.00</small>
        </h2>
        <div className="stack">
          <h3>What that GPA cost me</h3>
          <p>
            I still wanted a shot at a master’s abroad. At FAST I sometimes
            studied for 18 hours straight to keep my grades up. I’m proud of the
            result. Those hours aren’t a routine I’d recommend.
          </p>
        </div>
      </div>
    </Chapter>
  );
}
function Building() {
  return (
    <Chapter n={7} classes="building dark">
      <div className="wrap stack">
        <Label n={7} />
        <h2>Back to building.</h2>
        <p>
          Android led me to React Native, and React Native led to an internship.
          Every time I added something to an app, I found another part of the
          system I wanted to understand.
        </p>
      </div>
      <div className="rail" data-scene="enter">
        <div className="pan">
          {['Java', 'Android', 'React Native', 'Web', 'AI', 'Systems'].map(
            (t) => (
              <span key={t}>{t}</span>
            ),
          )}
        </div>
      </div>
    </Chapter>
  );
}
export default function Journey({ children }) {
  return (
    <>
      <Bench />
      <Discovery />
      <Dream />
      {children}
      <Fast />
      <Building />
    </>
  );
}

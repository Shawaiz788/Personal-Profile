import React from 'react';
import { Chapter, Label } from '../Navigation';
import '../../styles/personal.css';

export function Kumrat() {
  return (
    <Chapter n={5} classes="night dark">
      <figure data-scene="enter" className="reveal">
        <picture>
          <source srcSet="/assets/astro.webp" type="image/webp" />
          <img
            src="/assets/astro.jpg"
            loading="lazy"
            width="1000"
            height="1500"
            alt="The Milky Way over the trees and river in Kumrat Valley"
          />
        </picture>
        <figcaption className="mono">
          Kumrat Valley &nbsp; / &nbsp; Photograph by Shawaiz Ali Rehman
        </figcaption>
      </figure>
      <div className="stack">
        <Label n={5} />
        <p>
          After years of exams and applications, my father took me to Kumrat.
          For a little while I stopped trying to figure out what came next.
        </p>
        <h2>I just looked up.</h2>
        <p>
          I took this photograph of the Milky Way on that trip. I’m still proud
          of it.
        </p>
      </div>
    </Chapter>
  );
}

export default function PersonalChapters() {
  return (
    <>
      <Chapter n={9} classes="wrap split doubt">
        <div className="stack">
          <Label n={9} />
          <h2>I’m still figuring it out.</h2>
        </div>
        <div className="stack">
          <p>
            Will I be a mobile developer for the rest of my career? I don’t
            know. With AI changing how we write software, even the work I know
            well feels different.
          </p>
          <p>
            But I know what I’ll do when I come across something I don’t
            understand. I’ll try to build a small version of it. That part
            hasn’t changed since the syringes.
          </p>
        </div>
      </Chapter>
      <Chapter n={10} classes="wrap dark purpose">
        <Label n={10} />
        <h2>What would make all this worth it?</h2>
        <div className="reasons">
          {[
            [
              'At home',
              'I want my family to be comfortable. I want us to be able to pay for the things we need without having to worry about the basics.',
            ],
            [
              'Beyond home',
              'I’d like to have enough freedom to help other families too. I keep thinking about how much a single scholarship changed what was possible for me.',
            ],
            [
              'In my work',
              'If something I build makes an ordinary day easier for someone, that’s a good reason to keep going.',
            ],
          ].map(([title, copy]) => (
            <div key={title} className="split" data-scene="enter">
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </Chapter>
      <Chapter n={11} classes="wrap future stack">
        <Label n={11} />
        <h2>There’s a lot I’d like to see.</h2>
        <p>
          I’d like to travel, make time for my faith and be there for people who
          need help. I hope my family gets to enjoy the life I’m working toward
          with me.
        </p>
        <p>
          I can picture that much more clearly than I can picture a job title.
        </p>
      </Chapter>
    </>
  );
}

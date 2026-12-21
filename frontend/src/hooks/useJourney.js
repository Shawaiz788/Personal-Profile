import { useEffect } from 'react';
import { track } from '@vercel/analytics';

// One read pass per frame. CSS handles interpolation, React only sees chapter changes.
export default function useJourney(setActive, chapters) {
  useEffect(() => {
    const root = document.documentElement;
    const mast = document.querySelector('.mast');
    const sections = [...document.querySelectorAll('[data-chapter]')];
    const scenes = [...document.querySelectorAll('[data-scene]')];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const seen = new Set();
    let frame,
      previous = 0;
    function report(event, key, data) {
      if (seen.has(key)) return;
      seen.add(key);
      if (process.env.NODE_ENV === 'production') track(event, data);
    }
    function draw() {
      frame = null;
      const height = window.innerHeight;
      const progress = Math.max(
        0,
        Math.min(1, window.scrollY / Math.max(1, root.scrollHeight - height)),
      );
      let current = 1;
      for (const section of sections) {
        if (section.getBoundingClientRect().top > height * 0.44) break;
        current = Number(section.dataset.chapter);
      }
      const bar = mast.offsetHeight;
      const positions = scenes.map((el) => {
        const { top, height: h } = el.getBoundingClientRect();
        const enter = el.dataset.scene === 'enter';
        const value = enter
          ? (height - top) / (height + Math.min(height, h))
          : (bar - top) / Math.max(1, h - el.firstElementChild.offsetHeight);
        return reduced.matches ? 0 : Math.min(1, Math.max(0, value));
      });
      if (previous !== current) {
        previous = current;
        setActive(current);
        report('chapter_reached', 'c' + current, {
          chapter: current,
          title: chapters[current - 1][1],
        });
      }
      for (const percent of [25, 50, 75, 100])
        if (progress >= percent / 100 - 0.001)
          report('scroll_depth', 'd' + percent, { percent });
      root.classList.toggle('scrolled', window.scrollY > 20);
      mast.style.setProperty('--depth', progress);
      scenes.forEach((el, i) => {
        const v = positions[i].toFixed(4);
        if (el.style.getPropertyValue('--p') === v) return;
        el.style.setProperty('--p', v);
        if (el.dataset.steps) {
          el.dataset.step = Math.min(
            el.dataset.steps - 1,
            Math.floor(positions[i] * (+el.dataset.steps + 2)),
          );
          el.style.setProperty(
            '--remaining',
            Math.max(1, el.dataset.steps - 1 - el.dataset.step),
          );
        }
      });
    }
    function request() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function shortcut(event) {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        event.target.closest(
          'input, textarea, select, [contenteditable], dialog',
        ) ||
        document.querySelector('dialog[open]')
      )
        return;
      const key = event.key.toLowerCase();
      if (key !== 'j' && key !== 'k') return;
      const landmarks = [1, 8, 9, 12];
      const next =
        key === 'j'
          ? landmarks.find((n) => n > previous)
          : landmarks.reverse().find((n) => n < previous);
      if (next) sections[next - 1].scrollIntoView();
    }
    const observer = new ResizeObserver(request);
    observer.observe(document.body);
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    window.addEventListener('keydown', shortcut);
    reduced.addEventListener('change', request);
    draw();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      window.removeEventListener('keydown', shortcut);
      reduced.removeEventListener('change', request);
    };
  }, [setActive, chapters]);
}

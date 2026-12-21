import React, { useEffect, useRef, useState } from 'react';
import { FiCopy, FiArrowUpRight, FiDownload } from 'react-icons/fi';
import { Chapter, Label } from '../Navigation';
const email = 'shawaizali788@gmail.com';
export default function Contact() {
  const [toast, show] = useState('');
  const [status, setStatus] = useState('');
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      show('Email copied.');
    } catch {
      show('Select the email address to copy it.');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => show(''), 3000);
  }
  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('Sending…');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok || !(await response.json()).success) throw Error();
      setStatus('Message sent. Thank you!');
      form.reset();
    } catch {
      setStatus(
        'The form couldn’t send your message. Please email me directly.',
      );
    }
  }
  return (
    <Chapter n={12} classes="wrap closing paper">
      <Label n={12} />
      <div className="split">
        <div className="stack">
          <h2>I don’t know what I’ll build next.</h2>
          <p>
            I want it to matter to someone. If you’ve got a problem in mind, I’d
            like to hear about it.
          </p>
          <div className="email">
            <a href={'mailto:' + email}>{email}</a>
            <button aria-label="Copy email" onClick={copy}>
              <FiCopy />
            </button>
          </div>
          <div className="actions">
            <a className="link" href="https://github.com/Shawaiz788">
              GitHub <FiArrowUpRight />
            </a>
            <a
              className="link"
              href="https://www.linkedin.com/in/shawaiz-ali-rehman-52227427b/"
            >
              LinkedIn <FiArrowUpRight />
            </a>
            <a className="link" download href="/resume.pdf">
              Download résumé <FiDownload />
            </a>
          </div>
        </div>
        <img
          src="/assets/airplane-800.webp"
          alt=""
          loading="lazy"
          width="800"
          height="534"
        />
      </div>
      <details>
        <summary>Send a message</summary>
        <form onSubmit={send} className="stack">
          <label>
            Your name
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Your email
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows={4} required />
          </label>
          <button disabled={status === 'Sending…'} className="btn">
            Send message <FiArrowUpRight />
          </button>
          <div role="status">{status}</div>
        </form>
      </details>
      <div role="status" className="toast">
        {toast}
      </div>
      <footer>
        <strong>Shawaiz Ali Rehman</strong>
        <span>Mobile &amp; Software Engineer · Lahore, Pakistan</span>
        <a href="#story">Back to the start ↑</a>
      </footer>
    </Chapter>
  );
}

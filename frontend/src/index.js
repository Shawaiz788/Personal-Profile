import React from 'react';
import ReactDOM from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
    {/* Vercel Analytics — page views. Chapter/scroll-depth events are
        tracked separately from within the app via track() calls. */}
    <Analytics />
  </React.StrictMode>
);

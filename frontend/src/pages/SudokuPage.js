import React, { useEffect, useState } from 'react';
import SudokuGame from './SudokuGame';
import ThemeToggle from '../components/ThemeToggle';
export default function SudokuPage({ onNavigateHome }) {
  const [status, change] = useState('Copy game link');
  useEffect(() => {
    const old = document.title;
    document.title = 'Sudoku | Shawaiz Ali Rehman';
    return () => {
      document.title = old;
    };
  }, []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.origin + '/sudoku');
      change('Link copied.');
    } catch {
      change(window.location.origin + '/sudoku');
    }
  }
  return (
    <main className="standalone stack">
      <div className="actions">
        <button className="link" onClick={onNavigateHome}>
          ← Portfolio
        </button>
        <button className="link" onClick={copy}>
          {status}
        </button>
        <ThemeToggle />
      </div>
      <h1>Sudoku</h1>
      <p>
        I built the original game in x86 Assembly. Try a puzzle here or launch
        the DOS version.
      </p>
      <SudokuGame />
    </main>
  );
}

import './styles/motion.css';
import React, { lazy, Suspense, useEffect, useState } from 'react';
import Navigation from './components/Navigation';
import StoryContainer from './components/StoryContainer';
import './App.css';
const SudokuPage = lazy(() => import('./pages/SudokuPage'));
function isPuzzle() {
  const { pathname, hash, search } = window.location;
  return (
    /^\/(games\/)?sudoku(\/|$)/i.test(pathname) ||
    hash.toLowerCase() === '#sudoku' ||
    new URLSearchParams(search).get('page') === 'sudoku'
  );
}
export default function App() {
  const [game, setGame] = useState(isPuzzle);
  useEffect(() => {
    const change = () => setGame(isPuzzle());
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  useEffect(() => {
    if (game) return;
    const { hash, search } = window.location;
    const id =
      hash.slice(1) ||
      (new URLSearchParams(search).get('view') === 'quick' ? 'projects' : '');
    if (!id) return;
    const jump = () =>
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    jump();
  }, [game]);
  if (game)
    return (
      <Suspense fallback="Loading Sudoku…">
        <SudokuPage
          onNavigateHome={() => window.location.assign('/#projects')}
        />
      </Suspense>
    );
  return (
    <>
      <Navigation />
      <main>
        <StoryContainer />
      </main>
    </>
  );
}

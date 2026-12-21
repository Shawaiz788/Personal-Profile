import React, { useState } from 'react';
import '../styles/games.css';
const puzzle =
  '530070000600195000098000060800060003400803001700020006060000280000419005000080079';
const solution =
  '534678912672195348198342567859761423426853791713924856961537284287419635345286179';
export default function SudokuGame() {
  const [dos, toggle] = useState(false);
  const [cells, set] = useState(() => puzzle.split(''));
  const [selected, choose] = useState(2);
  const [check, show] = useState(false);
  const solved = cells.join('') === solution;
  function enter(value) {
    if (puzzle[selected] !== '0') return;
    set(cells.map((old, i) => (i === selected ? value : old)));
  }
  return (
    <div className="puzzle stack">
      <div className="actions">
        <button className="link" onClick={() => toggle(!dos)}>
          {dos ? 'Use touch board' : 'Run original x86 game'}
        </button>
        <a className="link" download href="/suduko.asm">
          Download .asm
        </a>
      </div>
      {dos ? (
        <>
          <p>Play with a keyboard. The original program runs in JS-DOS.</p>
          <iframe title="Sudoku DOS emulator" src="/sudoku-emulator.html" />
        </>
      ) : (
        <>
          <p>
            Choose an empty cell, then pick a digit. Each row, column and
            three-by-three square needs the digits 1 through 9.
          </p>
          <div className="board sudoku">
            {cells.map((v, i) => (
              <button
                key={i}
                disabled={puzzle[i] !== '0'}
                aria-pressed={i === selected}
                aria-label={
                  'Row ' +
                  (Math.floor(i / 9) + 1) +
                  ' column ' +
                  ((i % 9) + 1) +
                  ' ' +
                  (v === '0' ? 'blank' : v)
                }
                className={
                  check && v !== '0' && v !== solution[i] ? 'wrong' : ''
                }
                onClick={() => choose(i)}
                onKeyDown={(e) => {
                  if (/^[1-9]$/.test(e.key)) enter(e.key);
                  if (['Backspace', 'Delete'].includes(e.key)) enter('0');
                }}
              >
                {v === '0' ? '' : v}
              </button>
            ))}
          </div>
          <div className="board digits">
            {Array.from('123456789', (n) => (
              <button key={n} onClick={() => enter(n)}>
                {n}
              </button>
            ))}
          </div>
          <div className="actions">
            <button className="link" onClick={() => enter('0')}>
              Erase
            </button>
            <button className="link" onClick={() => show(!check)}>
              {check ? 'Hide mistakes' : 'Check answers'}
            </button>
            <button
              className="link"
              onClick={() => {
                set(puzzle.split(''));
                show(false);
              }}
            >
              Restart
            </button>
          </div>
          <div role="status">
            {solved
              ? 'Solved!'
              : check
                ? cells.filter((v, i) => v !== '0' && v !== solution[i])
                    .length + ' mistakes'
                : ''}
          </div>
        </>
      )}
    </div>
  );
}

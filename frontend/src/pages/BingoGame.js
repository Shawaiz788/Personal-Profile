import React, { useEffect, useRef, useState } from 'react';

const STORAGE_KEYS = {
  game: 'portfolio-bingo-active-game',
  scores: 'portfolio-bingo-high-scores',
  history: 'portfolio-bingo-history',
};

const BINGO_WORD = 'BINGO';
const MAX_HISTORY = 10;
const MIN_SIZE = 4;
const MAX_SIZE = 10;

function readStorage(key, fallbackValue) {
  if (typeof window === 'undefined') {
    return fallbackValue;
  }

  try {
    const rawValue = window.localStorage.getItem(key);
    return rawValue ? JSON.parse(rawValue) : fallbackValue;
  } catch {
    return fallbackValue;
  }
}

function writeStorage(key, value) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
}

function removeStorage(key) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.removeItem(key);
}

function clampSize(value) {
  const parsed = Number(value);
  if (!Number.isInteger(parsed)) {
    return 5;
  }

  return Math.max(MIN_SIZE, Math.min(MAX_SIZE, parsed));
}

function normalizeName(name, fallback) {
  const trimmed = name.trim().replace(/\s+/g, ' ');
  return trimmed || fallback;
}

function isValidName(name) {
  return /^[A-Za-z ]+$/.test(name.trim());
}

function shuffleNumbers(total) {
  const values = Array.from({ length: total }, (_, index) => index + 1);

  for (let index = values.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [values[index], values[swapIndex]] = [values[swapIndex], values[index]];
  }

  return values;
}

function createBoard(size) {
  const values = shuffleNumbers(size * size);
  const board = [];

  for (let row = 0; row < size; row += 1) {
    board.push(values.slice(row * size, (row + 1) * size));
  }

  return board;
}

function createMarkedBoards(players, calledNumbers) {
  const calledSet = new Set(calledNumbers);
  return players.map((player) =>
    player.board.map((row) => row.map((value) => calledSet.has(value))),
  );
}

function countPatterns(markedBoard, size) {
  let completedRows = 0;
  let completedColumns = 0;
  let completedDiagonals = 0;

  for (let row = 0; row < size; row += 1) {
    if (markedBoard[row].every(Boolean)) {
      completedRows += 1;
    }
  }

  for (let column = 0; column < size; column += 1) {
    let complete = true;

    for (let row = 0; row < size; row += 1) {
      if (!markedBoard[row][column]) {
        complete = false;
        break;
      }
    }

    if (complete) {
      completedColumns += 1;
    }
  }

  let forwardDiagonal = true;
  let backwardDiagonal = true;

  for (let index = 0; index < size; index += 1) {
    if (!markedBoard[index][index]) {
      forwardDiagonal = false;
    }

    if (!markedBoard[size - 1 - index][index]) {
      backwardDiagonal = false;
    }
  }

  if (forwardDiagonal) {
    completedDiagonals += 1;
  }

  if (backwardDiagonal) {
    completedDiagonals += 1;
  }

  return completedRows + completedColumns + completedDiagonals;
}

function deriveGameState(baseGame, calledNumbers) {
  const filteredCalls = [];
  const seenNumbers = new Set();
  let currentTurn = baseGame.startingTurn;
  let winnerIndex = null;
  let moveHistory = [];
  let marks = createMarkedBoards(baseGame.players, []);
  let patterns = marks.map((board) => countPatterns(board, baseGame.size));

  for (const rawNumber of calledNumbers) {
    const number = Number(rawNumber);

    if (!Number.isInteger(number) || seenNumbers.has(number)) {
      continue;
    }

    filteredCalls.push(number);
    seenNumbers.add(number);
    marks = createMarkedBoards(baseGame.players, filteredCalls);
    patterns = marks.map((board) => countPatterns(board, baseGame.size));
    moveHistory = [
      ...moveHistory,
      {
        number,
        playerIndex: currentTurn,
      },
    ];

    if (patterns[currentTurn] >= BINGO_WORD.length) {
      winnerIndex = currentTurn;
      break;
    }

    currentTurn = currentTurn === 0 ? 1 : 0;
  }

  return {
    ...baseGame,
    calledNumbers: filteredCalls,
    currentTurn,
    winnerIndex,
    status: winnerIndex === null ? 'active' : 'finished',
    marks,
    patterns,
    moveHistory,
    lastCalledNumber: filteredCalls.length
      ? filteredCalls[filteredCalls.length - 1]
      : null,
  };
}

function createFreshGame(setup) {
  const size = clampSize(setup.size);
  const playerOne = normalizeName(setup.playerOne, 'Player One');
  const playerTwo = normalizeName(setup.playerTwo, 'Player Two');
  const baseGame = {
    gameId: `BINGO-${String(Date.now()).slice(-6)}`,
    size,
    createdAt: new Date().toISOString(),
    startingTurn: Math.random() < 0.5 ? 0 : 1,
    players: [
      {
        name: playerOne,
        board: createBoard(size),
      },
      {
        name: playerTwo,
        board: createBoard(size),
      },
    ],
  };

  return deriveGameState(baseGame, []);
}

function mergeHighScores(entries, winnerName) {
  const nextEntries = entries.map((entry) => ({ ...entry }));
  const existingEntry = nextEntries.find((entry) => entry.name === winnerName);

  if (existingEntry) {
    existingEntry.wins += 1;
  } else {
    nextEntries.push({ name: winnerName, wins: 1 });
  }

  nextEntries.sort((left, right) => {
    if (right.wins !== left.wins) {
      return right.wins - left.wins;
    }

    return left.name.localeCompare(right.name);
  });

  return nextEntries.slice(0, MAX_HISTORY);
}

function mergeHistory(entries, game) {
  const winnerName = game.players[game.winnerIndex].name;
  const loserName = game.players[game.winnerIndex === 0 ? 1 : 0].name;

  return [
    {
      id: `${game.gameId}-${Date.now()}`,
      gameId: game.gameId,
      size: game.size,
      winner: winnerName,
      loser: loserName,
      totalCalls: game.calledNumbers.length,
      finishedAt: new Date().toISOString(),
    },
    ...entries,
  ].slice(0, MAX_HISTORY);
}

function getInitialGame() {
  const storedGame = readStorage(STORAGE_KEYS.game, null);

  if (
    !storedGame ||
    !storedGame.players ||
    storedGame.players.length !== 2 ||
    !storedGame.size
  ) {
    return null;
  }

  return deriveGameState(storedGame, storedGame.calledNumbers || []);
}

function getLetterProgress(patterns) {
  return BINGO_WORD.slice(0, Math.min(patterns, BINGO_WORD.length)) || '...';
}

function BingoGame() {
  const boardSectionRef = useRef(null);
  const shouldScrollToBoardRef = useRef(false);
  const [game, setGame] = useState(() => getInitialGame());
  const [setup, setSetup] = useState(() => {
    const storedGame = getInitialGame();

    if (storedGame) {
      return {
        size: storedGame.size,
        playerOne: storedGame.players[0].name,
        playerTwo: storedGame.players[1].name,
      };
    }

    return {
      size: 5,
      playerOne: 'Player One',
      playerTwo: 'Player Two',
    };
  });
  const [highScores, setHighScores] = useState(() =>
    readStorage(STORAGE_KEYS.scores, []),
  );
  const [history, setHistory] = useState(() =>
    readStorage(STORAGE_KEYS.history, []),
  );
  const [selectedNumber, setSelectedNumber] = useState(null);
  const [notice, setNotice] = useState(() =>
    getInitialGame()
      ? 'Saved Bingo match restored. Continue from the current turn or start a fresh game.'
      : 'Take turns calling numbers. Each call marks both boards. Complete five lines to win.',
  );

  useEffect(() => {
    if (game && game.status === 'active') {
      writeStorage(STORAGE_KEYS.game, game);
      return;
    }

    removeStorage(STORAGE_KEYS.game);
  }, [game]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.scores, highScores);
  }, [highScores]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.history, history);
  }, [history]);

  useEffect(() => {
    if (!game) {
      return;
    }

    setSetup({
      size: game.size,
      playerOne: game.players[0].name,
      playerTwo: game.players[1].name,
    });
  }, [game]);

  useEffect(() => {
    if (!game) {
      setSelectedNumber(null);
      return;
    }

    if (
      selectedNumber !== null &&
      game.calledNumbers.includes(selectedNumber)
    ) {
      setSelectedNumber(null);
    }
  }, [game, selectedNumber]);

  useEffect(() => {
    if (!game || !shouldScrollToBoardRef.current || !boardSectionRef.current) {
      return;
    }

    window.requestAnimationFrame(() => {
      boardSectionRef.current.scrollIntoView({
        behavior: 'auto',
        block: 'start',
      });
    });
    shouldScrollToBoardRef.current = false;
  }, [game]);

  const currentPlayer = game ? game.players[game.currentTurn] : null;
  const displayPlayerIndex = game
    ? game.status === 'finished'
      ? game.winnerIndex
      : game.currentTurn
    : null;
  const displayPlayer =
    game && displayPlayerIndex !== null
      ? game.players[displayPlayerIndex]
      : null;
  const displayMarks =
    game && displayPlayerIndex !== null ? game.marks[displayPlayerIndex] : null;
  const recentCalls = game
    ? game.calledNumbers.slice().reverse().slice(0, 12)
    : [];

  const handleSetupChange = (field) => (event) => {
    const nextValue =
      field === 'size' ? clampSize(event.target.value) : event.target.value;
    setSetup((currentSetup) => ({
      ...currentSetup,
      [field]: nextValue,
    }));
  };

  const handleStartGame = () => {
    const playerOne = normalizeName(setup.playerOne, 'Player One');
    const playerTwo = normalizeName(setup.playerTwo, 'Player Two');

    if (!isValidName(playerOne) || !isValidName(playerTwo)) {
      setNotice('Player names can only contain letters and spaces.');
      return;
    }

    if (playerOne.toLowerCase() === playerTwo.toLowerCase()) {
      setNotice(
        'Use different player names so score tracking and turns stay clear.',
      );
      return;
    }

    const nextGame = createFreshGame({
      size: setup.size,
      playerOne,
      playerTwo,
    });

    shouldScrollToBoardRef.current = true;
    setGame(nextGame);
    setSelectedNumber(null);
    setNotice(
      `Game ${nextGame.gameId} is ready. ${nextGame.players[nextGame.currentTurn].name} starts.`,
    );
  };

  const handleConfirmSelection = () => {
    if (!game || game.status !== 'active') {
      return;
    }

    if (selectedNumber === null) {
      setNotice('Select a number on the visible board, then confirm the move.');
      return;
    }

    if (game.calledNumbers.includes(selectedNumber)) {
      setNotice(`${selectedNumber} is already marked on both boards.`);
      return;
    }

    const nextState = deriveGameState(game, [
      ...game.calledNumbers,
      selectedNumber,
    ]);

    if (nextState.status === 'finished') {
      const winnerName = nextState.players[nextState.winnerIndex].name;
      setGame(nextState);
      setHighScores((currentScores) =>
        mergeHighScores(currentScores, winnerName),
      );
      setHistory((currentHistory) => mergeHistory(currentHistory, nextState));
      setSelectedNumber(null);
      setNotice(
        `${winnerName} completed ${BINGO_WORD} and wins game ${nextState.gameId}.`,
      );
      return;
    }

    setGame(nextState);
    setSelectedNumber(null);
    setNotice(
      `${selectedNumber} marked on both boards. ${nextState.players[nextState.currentTurn].name} is up next.`,
    );
  };

  const handleSelectNumber = (value) => {
    if (!game || game.status !== 'active') {
      return;
    }

    setSelectedNumber(value);
    setNotice(
      `${currentPlayer.name} selected ${value}. Press confirm to lock in the move.`,
    );
  };

  const handleUndo = () => {
    if (!game || !game.calledNumbers.length) {
      return;
    }

    const nextState = deriveGameState(game, game.calledNumbers.slice(0, -1));
    setGame(nextState);
    setSelectedNumber(null);
    setNotice('Last move removed from the board and turn order restored.');
  };

  const handleClearSavedGame = () => {
    setGame(null);
    setSelectedNumber(null);
    removeStorage(STORAGE_KEYS.game);
    setNotice('Saved game cleared. Start a new match when you are ready.');
  };

  return (
    <div className="puzzle stack">
      <details open={!game}>
        <summary>New match</summary>
        <div className="setup">
          <label>
            Board size
            <input
              type="number"
              min={MIN_SIZE}
              max={MAX_SIZE}
              value={setup.size}
              onChange={handleSetupChange('size')}
            />
          </label>
          <label>
            Player one
            <input
              value={setup.playerOne}
              onChange={handleSetupChange('playerOne')}
            />
          </label>
          <label>
            Player two
            <input
              value={setup.playerTwo}
              onChange={handleSetupChange('playerTwo')}
            />
          </label>
          <button className="btn" onClick={handleStartGame}>
            Start new game
          </button>
        </div>
      </details>
      <div role="status" ref={boardSectionRef}>
        {notice}
      </div>
      {game && (
        <>
          <h3>
            {displayPlayer.name} &middot;{' '}
            {getLetterProgress(game.patterns[displayPlayerIndex])}
          </h3>
          <div
            className="board"
            style={{ gridTemplateColumns: 'repeat(' + game.size + ',1fr)' }}
          >
            {displayPlayer.board.flatMap((row, r) =>
              row.map((value, c) => (
                <button
                  key={value}
                  aria-pressed={selectedNumber === value}
                  onClick={() => handleSelectNumber(value)}
                  disabled={displayMarks[r][c] || game.status !== 'active'}
                >
                  {displayMarks[r][c] ? '\u00d7' : value}
                </button>
              )),
            )}
          </div>
          <div className="actions">
            <button
              className="btn"
              disabled={selectedNumber === null || game.status !== 'active'}
              onClick={handleConfirmSelection}
            >
              Confirm number
            </button>
            <button
              className="link"
              disabled={!recentCalls.length || game.status !== 'active'}
              onClick={handleUndo}
            >
              Undo move
            </button>
            <button className="link" onClick={handleClearSavedGame}>
              Clear game
            </button>
          </div>
          <div>Recent calls &middot; {recentCalls.join(', ') || 'None'}</div>
          {game.players.map((player, i) => (
            <div key={player.name}>
              {player.name} &middot; {game.patterns[i]} lines
            </div>
          ))}
        </>
      )}
      <details>
        <summary>Scores and history</summary>
        {highScores.length
          ? highScores.map((s) => (
              <div key={s.name}>
                {s.name} &middot; {s.wins} wins
              </div>
            ))
          : 'No matches yet.'}
        {history.map((h) => (
          <div key={h.id}>
            {h.winner} beat {h.loser} in {h.totalCalls} calls
          </div>
        ))}
      </details>
    </div>
  );
}
export default BingoGame;

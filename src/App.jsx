import React, { useReducer, useState, useEffect } from 'react';
import { Play, Trash2 } from 'lucide-react';
import { gameReducer, initialState } from './reducers/gameReducer';
import { getComputerMove } from './utils/gameLogic';

import Board from './components/Board';
import Scoreboard from './components/Scoreboard';
import GameControls from './components/GameControls';
import StatusMessage from './components/StatusMessage';

export default function App() {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const [isAiThinking, setIsAiThinking] = useState(false);

  const {
    board,
    isXNext,
    winner,
    winningLine,
    scores,
    gameMode,
    difficulty,
    playerSymbol
  } = state;

  // Determine if it is currently the AI's turn to play
  const isAiTurn =
    gameMode === 'pve' &&
    !winner &&
    (isXNext ? playerSymbol === 'O' : playerSymbol === 'X');

  // Trigger AI move calculation and execution
  useEffect(() => {
    if (!isAiTurn) {
      setIsAiThinking(false);
      return;
    }

    setIsAiThinking(true);

    const computerSymbol = playerSymbol === 'X' ? 'O' : 'X';
    const aiMoveIndex = getComputerMove(board, difficulty, computerSymbol, playerSymbol);

    // Add a natural thinking latency of 600ms for a better UX
    const timer = setTimeout(() => {
      if (aiMoveIndex !== null && aiMoveIndex !== undefined) {
        dispatch({ type: 'MAKE_MOVE', payload: { index: aiMoveIndex } });
      }
      setIsAiThinking(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [isAiTurn, board, difficulty, playerSymbol]);

  // Handle human player clicking on a square
  const handleSquareClick = (index) => {
    // Prevent double clicking or clicking during AI's turn
    if (isAiTurn || isAiThinking || winner || board[index]) return;
    dispatch({ type: 'MAKE_MOVE', payload: { index } });
  };

  return (
    <>
      <div className="game-container">
        {/* Header Section */}
        <header className="header">
          <h1>Tic-Tac-Toe</h1>
          <p>A premium reactive gaming experience</p>
        </header>

        {/* Configuration Toggles */}
        <GameControls
          gameMode={gameMode}
          difficulty={difficulty}
          playerSymbol={playerSymbol}
          onChangeMode={(mode) => dispatch({ type: 'SET_GAME_MODE', payload: mode })}
          onChangeDifficulty={(diff) => dispatch({ type: 'SET_DIFFICULTY', payload: diff })}
          onChangeSymbol={(symbol) => dispatch({ type: 'SET_PLAYER_SYMBOL', payload: symbol })}
          disabled={isAiThinking}
        />

        {/* CUSTOM FEATURE: Scoreboard (X wins / O wins / draws) */}
        <Scoreboard
          scores={scores}
          gameMode={gameMode}
          playerSymbol={playerSymbol}
          isXNext={isXNext}
          hasWinner={!!winner}
        />

        {/* Live Status Turn Message */}
        <StatusMessage
          isXNext={isXNext}
          winner={winner}
          gameMode={gameMode}
          playerSymbol={playerSymbol}
          isAiThinking={isAiThinking}
          onPlayAgain={() => dispatch({ type: 'RESET_BOARD' })}
        />

        {/* The 3x3 Gaming Grid */}
        <Board
          board={board}
          onSquareClick={handleSquareClick}
          winningLine={winningLine}
          isXNext={isXNext}
          disabled={isAiThinking || !!winner}
        />

        {/* Footer Actions (Undo, Reset Round, Hard Reset) */}
        <div className="action-buttons">
          <button
            className="btn btn-primary"
            onClick={() => dispatch({ type: 'RESET_BOARD' })}
            disabled={isAiThinking}
            type="button"
          >
            <Play size={16} />
            New Round
          </button>

          <button
            className="btn btn-danger-outline"
            onClick={() => dispatch({ type: 'RESET_ALL' })}
            disabled={isAiThinking}
            title="Reset board and scoreboard"
            type="button"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <footer className="footer">
        Designed with Vanilla CSS & React useReducer
      </footer>
    </>
  );
}

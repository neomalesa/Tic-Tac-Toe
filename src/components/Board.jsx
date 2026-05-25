import React from 'react';
import Square from './Square';

/**
 * Renders the 3x3 grid of squares.
 */
export default function Board({ board, onSquareClick, winningLine, isXNext, disabled }) {
  const currentTurn = isXNext ? 'X' : 'O';

  return (
    <div className="board-container">
      <div className="board-grid">
        {board.map((value, index) => {
          const isWinningSquare = winningLine ? winningLine.includes(index) : false;
          return (
            <Square
              key={index}
              value={value}
              onClick={() => onSquareClick(index)}
              isWinningSquare={isWinningSquare}
              currentTurn={currentTurn}
              disabled={disabled}
            />
          );
        })}
      </div>
    </div>
  );
}

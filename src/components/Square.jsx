import React from 'react';

/**
 * Renders a single square button on the TicTacToe board.
 */
export default function Square({ value, onClick, isWinningSquare, currentTurn, disabled }) {
  const isFilled = value !== null;

  // Determine CSS classes for styling
  let btnClasses = 'square-btn';
  if (isFilled) {
    btnClasses += ' filled';
    if (isWinningSquare) {
      btnClasses += value === 'X' ? ' win-x' : ' win-o';
    }
  } else if (!disabled) {
    btnClasses += ' available';
    btnClasses += currentTurn === 'X' ? ' hover-x' : ' hover-o';
  }

  return (
    <button
      className={btnClasses}
      onClick={onClick}
      disabled={disabled || isFilled}
      aria-label={isFilled ? `Square occupied by ${value}` : 'Empty square'}
    >
      {value === 'X' && (
        <svg className="mark-svg mark-x" viewBox="0 0 100 100">
          <path
            d="M 20 20 L 80 80"
            strokeDasharray="90"
            strokeDashoffset="90"
          />
          <path
            d="M 80 20 L 20 80"
            strokeDasharray="90"
            strokeDashoffset="90"
          />
        </svg>
      )}
      {value === 'O' && (
        <svg className="mark-svg mark-o" viewBox="0 0 100 100">
          <path
            d="M 50 15 A 35 35 0 1 1 49.9 15 Z"
            strokeDasharray="220"
            strokeDashoffset="220"
          />
        </svg>
      )}
    </button>
  );
}

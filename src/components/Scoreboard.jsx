import React from 'react';

/**
 * CUSTOM FEATURE: Scoreboard (X wins / O wins / draws)
 * Renders the scoreboard with X wins, Draws, and O wins.
 * Uses key-based remounting to trigger the bump animation when score changes.
 */
export default function Scoreboard({ scores, gameMode, playerSymbol, isXNext, hasWinner }) {
  const getXLabel = () => {
    if (gameMode === 'pve') {
      return playerSymbol === 'X' ? 'You (X)' : 'CPU (X)';
    }
    return 'Player X';
  };

  const getOLabel = () => {
    if (gameMode === 'pve') {
      return playerSymbol === 'O' ? 'You (O)' : 'CPU (O)';
    }
    return 'Player O';
  };

  // Determine active turn
  const isXActive = isXNext && !hasWinner;
  const isOActive = !isXNext && !hasWinner;

  // Determine who is currently leading (must have score > 0 and greater than opponent)
  const isXLeading = scores.X > scores.O && scores.X > 0;
  const isOLeading = scores.O > scores.X && scores.O > 0;

  return (
    <div className="scoreboard">
      <div className={`score-card x-card${isXActive ? ' active' : ''}${isXLeading ? ' leader' : ''}`}>
        <div className="score-header">
          <span className="score-label">{getXLabel()}</span>
          {isXLeading && <span className="leader-crown" title="Current Match Leader">👑</span>}
        </div>
        <span key={`x-${scores.X}`} className="score-val score-bump">
          {scores.X}
        </span>
      </div>
      <div className="score-card draws-card">
        <span className="score-label">Draws</span>
        <span key={`draws-${scores.draws}`} className="score-val score-bump">
          {scores.draws}
        </span>
      </div>
      <div className={`score-card o-card${isOActive ? ' active' : ''}${isOLeading ? ' leader' : ''}`}>
        <div className="score-header">
          <span className="score-label">{getOLabel()}</span>
          {isOLeading && <span className="leader-crown" title="Current Match Leader">👑</span>}
        </div>
        <span key={`o-${scores.O}`} className="score-val score-bump">
          {scores.O}
        </span>
      </div>
    </div>
  );
}

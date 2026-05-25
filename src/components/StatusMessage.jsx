import React from 'react';
import { Trophy, Handshake, BrainCircuit } from 'lucide-react';

/**
 * Renders both the live turn indicator and the overlay shown when the game ends.
 */
export default function StatusMessage({
  isXNext,
  winner,
  gameMode,
  playerSymbol,
  isAiThinking,
  onPlayAgain
}) {
  const currentSymbol = isXNext ? 'X' : 'O';

  // --- Live Status Bar Content ---
  const renderLiveStatus = () => {
    if (isAiThinking) {
      return (
        <span className="status-label">
          <BrainCircuit size={16} className="ai-pulse" style={{ animation: 'pulse 1s infinite alternate' }} />
          Computer is thinking...
        </span>
      );
    }

    if (gameMode === 'pve') {
      const isPlayerTurn = isXNext === (playerSymbol === 'X');
      return (
        <span className="status-label">
          {isPlayerTurn ? (
            <>
              Your Turn (
              <span className={playerSymbol === 'X' ? 'symbol-span-x' : 'symbol-span-o'}>
                {playerSymbol}
              </span>
              )
            </>
          ) : (
            'Computer is deciding...'
          )}
        </span>
      );
    }

    // PvP Mode
    return (
      <span className="status-label">
        Next Player:{' '}
        <span className={currentSymbol === 'X' ? 'symbol-span-x' : 'symbol-span-o'}>
          {currentSymbol}
        </span>
      </span>
    );
  };

  // Determine indicator turn class
  let statusIndicatorClass = 'status-indicator';
  if (!winner) {
    statusIndicatorClass += currentSymbol === 'X' ? ' turn-x' : ' turn-o';
  }

  // --- Game Over Overlay Content ---
  const isDraw = winner === 'DRAW';
  const isPlayerWinner = winner === playerSymbol;

  let overlayTitle = '';
  let overlayTitleClass = 'overlay-title';
  let overlayIcon = null;

  if (winner) {
    if (isDraw) {
      overlayTitle = "It's a Draw!";
      overlayTitleClass += ' draw-text';
      overlayIcon = <Handshake size={48} className="text-secondary" style={{ color: '#94a3b8' }} />;
    } else if (gameMode === 'pve') {
      if (isPlayerWinner) {
        overlayTitle = 'Victory!';
        overlayTitleClass += playerSymbol === 'X' ? ' win-text-x' : ' win-text-o';
        overlayIcon = <Trophy size={48} style={{ color: '#eab308' }} />;
      } else {
        overlayTitle = 'Computer Wins!';
        overlayTitleClass += playerSymbol === 'X' ? ' win-text-o' : ' win-text-x'; // AI is opposite of player symbol
        overlayIcon = <BrainCircuit size={48} style={{ color: '#ec4899' }} />;
      }
    } else {
      // PvP
      overlayTitle = `Player ${winner} Wins!`;
      overlayTitleClass += winner === 'X' ? ' win-text-x' : ' win-text-o';
      overlayIcon = <Trophy size={48} style={{ color: '#eab308' }} />;
    }
  }

  return (
    <>
      {/* Live status bar shown below scoreboard */}
      <div className={statusIndicatorClass}>{renderLiveStatus()}</div>

      {/* Full-card glassmorphic game-over overlay */}
      <div className={`game-over-overlay ${winner ? 'show' : ''}`}>
        <div className="overlay-content">
          <div className="winner-icon-wrap">{overlayIcon}</div>
          <h2 className={overlayTitleClass}>{overlayTitle}</h2>
          <p className="overlay-subtitle">
            {isDraw
              ? 'Great minds think alike.'
              : gameMode === 'pve' && isPlayerWinner
              ? 'You beat the machine!'
              : gameMode === 'pve'
              ? 'The machine prevails.'
              : `Well played, Player ${winner}!`}
          </p>
          <button className="overlay-btn" onClick={onPlayAgain} type="button">
            Play Again
          </button>
        </div>
      </div>
    </>
  );
}

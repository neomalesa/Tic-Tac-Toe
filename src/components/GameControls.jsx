import React from 'react';
import { Users, Cpu, ShieldAlert, Zap, Brain } from 'lucide-react';

/**
 * Control Panel for game configuration: mode, player symbol, and difficulty.
 */
export default function GameControls({
  gameMode,
  difficulty,
  playerSymbol,
  onChangeMode,
  onChangeDifficulty,
  onChangeSymbol,
  disabled
}) {
  return (
    <div className="controls-panel">
      {/* Game Mode Selector */}
      <div className="control-row">
        <span className="control-label">Game Mode</span>
        <div className="toggle-group">
          <button
            className={`toggle-btn ${gameMode === 'pvp' ? 'active' : ''}`}
            onClick={() => onChangeMode('pvp')}
            disabled={disabled}
            type="button"
          >
            <Users size={14} />
            Player vs Player
          </button>
          <button
            className={`toggle-btn ${gameMode === 'pve' ? 'active' : ''}`}
            onClick={() => onChangeMode('pve')}
            disabled={disabled}
            type="button"
          >
            <Cpu size={14} />
            Vs Computer
          </button>
        </div>
      </div>

      {/* Conditionally show Symbol Selector and Difficulty if in PvE Mode */}
      {gameMode === 'pve' && (
        <>
          {/* Symbol Selector */}
          <div className="control-row">
            <span className="control-label">Play As</span>
            <div className="toggle-group">
              <button
                className={`toggle-btn symbol-x ${playerSymbol === 'X' ? 'active' : ''}`}
                onClick={() => onChangeSymbol('X')}
                disabled={disabled}
                type="button"
              >
                X
              </button>
              <button
                className={`toggle-btn symbol-o ${playerSymbol === 'O' ? 'active' : ''}`}
                onClick={() => onChangeSymbol('O')}
                disabled={disabled}
                type="button"
              >
                O
              </button>
            </div>
          </div>

          {/* Difficulty Selector */}
          <div className="control-row">
            <span className="control-label">Difficulty</span>
            <div className="toggle-group">
              <button
                className={`toggle-btn ${difficulty === 'easy' ? 'active' : ''}`}
                onClick={() => onChangeDifficulty('easy')}
                disabled={disabled}
                type="button"
              >
                <Zap size={13} />
                Easy
              </button>
              <button
                className={`toggle-btn ${difficulty === 'medium' ? 'active' : ''}`}
                onClick={() => onChangeDifficulty('medium')}
                disabled={disabled}
                type="button"
              >
                <Brain size={13} />
                Medium
              </button>
              <button
                className={`toggle-btn ${difficulty === 'impossible' ? 'active' : ''}`}
                onClick={() => onChangeDifficulty('impossible')}
                disabled={disabled}
                type="button"
              >
                <ShieldAlert size={13} />
                Impossible
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

import { calculateWinner } from '../utils/gameLogic';

export const initialState = {
  board: Array(9).fill(null),
  isXNext: true,
  winner: null, // 'X', 'O', 'DRAW', or null
  winningLine: null, // Array of 3 indices or null
  // CUSTOM FEATURE: Scoreboard (X wins / O wins / draws)
  scores: {
    X: 0,
    O: 0,
    draws: 0
  },
  gameMode: 'pve', // 'pvp' (Player vs Player) or 'pve' (Player vs AI)
  difficulty: 'impossible', // 'easy', 'medium', 'impossible'
  playerSymbol: 'X' // Human symbol in PvE mode ('X' or 'O')
};

/**
 * Helper to determine who starts based on player symbol and mode.
 * In TicTacToe, 'X' always goes first.
 */
function getInitialIsXNext(playerSymbol, gameMode) {
  return true; // 'X' always starts
}

export function gameReducer(state, action) {
  switch (action.type) {
    case 'MAKE_MOVE': {
      const { index } = action.payload;

      // Prevent move if cell is occupied or game is already over
      if (state.board[index] || state.winner) {
        return state;
      }

      const currentSymbol = state.isXNext ? 'X' : 'O';
      const newBoard = [...state.board];
      newBoard[index] = currentSymbol;

      const result = calculateWinner(newBoard);
      const winner = result ? result.winner : null;
      const winningLine = result ? result.line : null;

      // CUSTOM FEATURE: Scoreboard (X wins / O wins / draws) - Update scores if game ended
      const newScores = { ...state.scores };
      if (winner) {
        if (winner === 'DRAW') {
          newScores.draws += 1;
        } else {
          newScores[winner] += 1;
        }
      }

      return {
        ...state,
        board: newBoard,
        isXNext: !state.isXNext,
        winner,
        winningLine,
        scores: newScores
      };
    }



    case 'RESET_BOARD': {
      return {
        ...state,
        board: Array(9).fill(null),
        isXNext: getInitialIsXNext(state.playerSymbol, state.gameMode),
        winner: null,
        winningLine: null
      };
    }

    case 'RESET_ALL': {
      return {
        ...state,
        board: Array(9).fill(null),
        isXNext: getInitialIsXNext(state.playerSymbol, state.gameMode),
        winner: null,
        winningLine: null,
        // CUSTOM FEATURE: Scoreboard (X wins / O wins / draws) - Reset scores
        scores: { X: 0, O: 0, draws: 0 }
      };
    }

    case 'SET_GAME_MODE': {
      const mode = action.payload;
      return {
        ...state,
        gameMode: mode,
        board: Array(9).fill(null),
        isXNext: true,
        winner: null,
        winningLine: null,
        // CUSTOM FEATURE: Scoreboard (X wins / O wins / draws) - Reset scores on mode change
        scores: { X: 0, O: 0, draws: 0 }
      };
    }

    case 'SET_DIFFICULTY': {
      const difficulty = action.payload;
      return {
        ...state,
        difficulty,
        board: Array(9).fill(null),
        isXNext: getInitialIsXNext(state.playerSymbol, state.gameMode),
        winner: null,
        winningLine: null
      };
    }

    case 'SET_PLAYER_SYMBOL': {
      const symbol = action.payload;
      return {
        ...state,
        playerSymbol: symbol,
        board: Array(9).fill(null),
        isXNext: true,
        winner: null,
        winningLine: null,
        // CUSTOM FEATURE: Scoreboard (X wins / O wins / draws) - Reset scores on symbol change
        scores: { X: 0, O: 0, draws: 0 }
      };
    }

    default:
      return state;
  }
}

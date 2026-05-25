export const WINNING_COMBINATIONS = [
  [0, 1, 2], // Rows
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6], // Columns
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8], // Diagonals
  [2, 4, 6]
];

/**
 * Determines if there is a winner or a draw on the current board.
 * @param {Array} board - Array of 9 elements representing the board cells
 * @returns {Object|null} { winner, line } where winner is 'X', 'O', or 'DRAW', or null
 */
export function calculateWinner(board) {
  for (let i = 0; i < WINNING_COMBINATIONS.length; i++) {
    const [a, b, c] = WINNING_COMBINATIONS[i];
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: WINNING_COMBINATIONS[i] };
    }
  }

  if (board.every((cell) => cell !== null)) {
    return { winner: 'DRAW', line: null };
  }

  return null;
}

/**
 * Returns an array of empty indexes on the board.
 */
function getEmptyIndices(board) {
  return board
    .map((cell, idx) => (cell === null ? idx : null))
    .filter((idx) => idx !== null);
}

/**
 * Easy AI: Picks a random empty cell.
 */
function getEasyMove(board) {
  const emptyIndices = getEmptyIndices(board);
  if (emptyIndices.length === 0) return null;
  const randomIndex = Math.floor(Math.random() * emptyIndices.length);
  return emptyIndices[randomIndex];
}

/**
 * Medium AI: Checks if AI can win, blocks player from winning, or falls back to center/random.
 */
function getMediumMove(board, computerSymbol, playerSymbol) {
  const emptyIndices = getEmptyIndices(board);
  if (emptyIndices.length === 0) return null;

  // 1. Can the computer win in this move?
  for (const idx of emptyIndices) {
    const boardCopy = [...board];
    boardCopy[idx] = computerSymbol;
    const result = calculateWinner(boardCopy);
    if (result && result.winner === computerSymbol) {
      return idx;
    }
  }

  // 2. Can the player win in their next move? Block them!
  for (const idx of emptyIndices) {
    const boardCopy = [...board];
    boardCopy[idx] = playerSymbol;
    const result = calculateWinner(boardCopy);
    if (result && result.winner === playerSymbol) {
      return idx;
    }
  }

  // 3. Take center if empty (60% chance)
  if (emptyIndices.includes(4) && Math.random() < 0.6) {
    return 4;
  }

  // 4. Default to easy (random)
  return getEasyMove(board);
}

/**
 * Minimax algorithm helper for impossible mode.
 */
function minimax(tempBoard, depth, isMaximizing, computerSymbol, playerSymbol) {
  const result = calculateWinner(tempBoard);

  if (result) {
    if (result.winner === computerSymbol) return 10 - depth;
    if (result.winner === playerSymbol) return depth - 10;
    if (result.winner === 'DRAW') return 0;
  }

  const emptyIndices = getEmptyIndices(tempBoard);
  if (emptyIndices.length === 0) return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (const idx of emptyIndices) {
      tempBoard[idx] = computerSymbol;
      const score = minimax(tempBoard, depth + 1, false, computerSymbol, playerSymbol);
      tempBoard[idx] = null;
      bestScore = Math.max(bestScore, score);
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (const idx of emptyIndices) {
      tempBoard[idx] = playerSymbol;
      const score = minimax(tempBoard, depth + 1, true, computerSymbol, playerSymbol);
      tempBoard[idx] = null;
      bestScore = Math.min(bestScore, score);
    }
    return bestScore;
  }
}

/**
 * Impossible AI: Uses Minimax to compute the optimal move.
 */
function getImpossibleMove(board, computerSymbol, playerSymbol) {
  const emptyIndices = getEmptyIndices(board);
  if (emptyIndices.length === 0) return null;

  let bestScore = -Infinity;
  let bestMove = null;

  for (const idx of emptyIndices) {
    const boardCopy = [...board];
    boardCopy[idx] = computerSymbol;
    const score = minimax(boardCopy, 0, false, computerSymbol, playerSymbol);
    if (score > bestScore) {
      bestScore = score;
      bestMove = idx;
    }
  }

  return bestMove;
}

/**
 * Main function to compute computer move based on difficulty.
 */
export function getComputerMove(board, difficulty, computerSymbol, playerSymbol) {
  switch (difficulty) {
    case 'easy':
      return getEasyMove(board);
    case 'medium':
      return getMediumMove(board, computerSymbol, playerSymbol);
    case 'impossible':
    default:
      return getImpossibleMove(board, computerSymbol, playerSymbol);
  }
}

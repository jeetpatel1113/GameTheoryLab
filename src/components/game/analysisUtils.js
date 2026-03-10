// Utility functions for analyzing game states

// Values: 
// 1 = Current Player Wins (L win if L's turn? No, standard minimax returns value for Maximizer)
// Our notation:
// "+-" = Left Wins (Value for L is +1)
// "-+" = Right Wins (Value for L is -1)
// "00" = Draw

// Helper to check TTT winner
const checkTTTWinner = (squares) => {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
};

// Returns: "+-" (X/L wins), "-+" (O/R wins), "00" (Draw), or null if unfinished
export const evaluateTicTacToeState = (board) => {
  const winner = checkTTTWinner(board);
  if (winner === 'X') return '+-'; // Using X as 'L' equivalent for notation consistency
  if (winner === 'O') return '-+'; // Using O as 'R' equivalent
  if (board.every(Boolean)) return '00';
  return null; // Ongoing
};

// Generates next possible moves and their values
// Returns array of { move, nextState, value }
export const analyzeTicTacToe = (board, isXNext) => {
  const moves = [];
  const player = isXNext ? 'X' : 'O';

  // Find all empty spots
  for (let i = 0; i < board.length; i++) {
    if (!board[i]) {
      const nextBoard = [...board];
      nextBoard[i] = player;
      
      // We need to evaluate this next state. 
      // For simple TTT, we can do a depth-limited or full minimax since 9! is small.
      const value = minimaxTTT(nextBoard, !isXNext, true); 
      
      // Map minimax score to our notation
      // Score +10 = X wins (+-)
      // Score -10 = O wins (-+)
      // Score 0 = Draw (00)
      let notation = '00';
      if (value > 0) notation = '+-';
      else if (value < 0) notation = '-+';

      moves.push({
        move: `(${Math.floor(i/3)+1}, ${(i%3)+1})`,
        board: nextBoard,
        value: notation,
        rawScore: value
      });
    }
  }
  return moves;
};

const scores = {
  X: 10,
  O: -10,
  Draw: 0
};

const minimaxTTT = (board, isXNext, isMaximizing) => {
  const winner = checkTTTWinner(board);
  if (winner) return scores[winner];
  if (board.every(Boolean)) return scores.Draw;

  if (isXNext) { // X is maximizing
    let bestScore = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = 'X';
        const score = minimaxTTT(board, false, false);
        board[i] = null;
        bestScore = Math.max(score, bestScore);
      }
    }
    return bestScore;
  } else { // O is minimizing
    let bestScore = Infinity;
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = 'O';
        const score = minimaxTTT(board, true, true);
        board[i] = null;
        bestScore = Math.min(score, bestScore);
      }
    }
    return bestScore;
  }
};

// Nim Analysis
// Value: "+-" if nim-sum != 0 (Next player wins), "-+" if nim-sum == 0 (Next player loses / Previous wins)
// Note: In Nim, L/R distinction is just "Next Player". 
// But if we map current state:
// If nim-sum != 0, Current Player Can Force Win.
// If it is L's turn: L wins (+-)
// If it is R's turn: R wins (-+) [Wait, our notation says -+ means R wins]
// Let's standardise: 
// "+-" = Left Player (Player 1) has winning strategy.
// "-+" = Right Player (Player 2) has winning strategy.

export const analyzeNim = (heaps, playerTurn) => {
  const nimSum = heaps.reduce((a, b) => a ^ b, 0);
  
  // If nimSum != 0, current player has a winning move.
  // If playerTurn == 1 (L), and nimSum != 0, L wins => "+-"
  // If playerTurn == 1 (L), and nimSum == 0, L loses (R wins) => "-+"
  // If playerTurn == 2 (R), and nimSum != 0, R wins => "-+"
  // If playerTurn == 2 (R), and nimSum == 0, R loses (L wins) => "+-"
  
  let currentValue = '00';
  if (playerTurn === 1) {
    currentValue = nimSum !== 0 ? '+-' : '-+';
  } else {
    currentValue = nimSum !== 0 ? '-+' : '+-';
  }

  // Generate next possible states restricted to 1 step
  // Since game tree can be huge, we only look at immediate next moves.
  const moves = [];
  
  // Optimization: Don't generate ALL moves for huge heaps.
  // Just show "Winning Moves" and maybe "Losing Moves" or a subset.
  
  for (let i = 0; i < heaps.length; i++) {
    const heapSize = heaps[i];
    // Iterate all possible removals
    for (let remove = 1; remove <= heapSize; remove++) {
       const nextHeaps = [...heaps];
       nextHeaps[i] -= remove;
       const nextNimSum = nextHeaps.reduce((a, b) => a ^ b, 0);
       
       // Calculate value of this next state
       // Next turn is opponent.
       const nextTurn = playerTurn === 1 ? 2 : 1;
       let nextVal = '00';
       if (nextTurn === 1) nextVal = nextNimSum !== 0 ? '+-' : '-+';
       else nextVal = nextNimSum !== 0 ? '-+' : '+-';
       
       moves.push({
         move: `H${i}-${remove}`,
         board: nextHeaps,
         value: nextVal, // The theoretical value of the RESULTING state.
         isWinningMove: nextNimSum === 0 // If we leave 0 sum to opponent, we win.
       });
    }
  }
  return { currentValue, moves };
};

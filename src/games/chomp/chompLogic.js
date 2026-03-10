import { useState } from 'react';

// Chomp Logic
// Board represented as 2D boolean array or just max column per row?
// Since it's a "Young diagram" shape (non-increasing row lengths), we can store row lengths.
// E.g. [5, 5, 5, 5] -> Start 5x4 board.
// Move (r, c): 
// For all rows i >= r, new length = min(currentLength, c).

export const useChompGame = (rows = 4, cols = 5) => {
  const [rowLengths, setRowLengths] = useState(Array(rows).fill(cols));
  const [playerTurn, setPlayerTurn] = useState(1);
  const [winner, setWinner] = useState(null);
  const [history, setHistory] = useState([]);

  const makeMove = (r, c) => {
    if (winner) return;
    
    // Eating poison?
    if (r === 0 && c === 0) {
      // Current player ate poison -> Other player wins
      setWinner(playerTurn === 1 ? 2 : 1);
      return;
    }

    const newLengths = [...rowLengths];
    // Chomp logic: Remove (r,c) and everything below/right.
    // For every row i >= r, the new length is at most c.
    let changed = false;
    for (let i = r; i < rows; i++) {
        if (newLengths[i] > c) {
            newLengths[i] = c;
            changed = true;
        }
    }

    if (!changed) return; // Invalid move (already eaten)

    setRowLengths(newLengths);

    // Record History
    const currentPlayer = playerTurn === 1 ? 'L' : 'R';
    setHistory(prev => [...prev, {
      player: currentPlayer,
      description: `Chomped at (${r},${c})`
    }]);

    // Check Win?
    // In Chomp, win is usually defined as "forcing the other player to eat the poison".
    // If the board is reduced to just (0,0) i.e. rowLengths = [1, 0, 0...], 
    // then the NEXT player must eat (0,0) and lose.
    // So the CURRENT player (who just moved) wins effectively.
    
    const isOnlyPoisonLeft = newLengths[0] === 1 && newLengths.slice(1).every(l => l === 0);
    
    if (isOnlyPoisonLeft) {
      setWinner(playerTurn);
    } else {
      setPlayerTurn(playerTurn === 1 ? 2 : 1);
    }
  };

  const resetGame = () => {
    setRowLengths(Array(rows).fill(cols));
    setPlayerTurn(1);
    setWinner(null);
    setHistory([]);
  };

  return {
    rowLengths,
    playerTurn,
    winner,
    history,
    makeMove,
    resetGame
  };
};

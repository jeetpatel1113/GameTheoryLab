import { useState } from 'react';

// Domineering Logic
// Grid: r x c
// L (Vertical): 1x2. Occupies (r,c) and (r+1, c).
// R (Horizontal): 2x1. Occupies (r,c) and (r, c+1).

export const useDomineeringGame = (rows = 4, cols = 4) => {
  // Use a Map for occupied cells "row,col" -> 'L' or 'R'
  const [occupied, setOccupied] = useState(new Map());
  const [playerTurn, setPlayerTurn] = useState(1); // 1 = L, 2 = R
  const [winner, setWinner] = useState(null);
  const [history, setHistory] = useState([]);

  const canPlace = (r, c, player, currentOccupied) => {
      // Check bounds and occupancy
      if (player === 1) { // Vertical
          if (r + 1 >= rows) return false;
          if (currentOccupied.has(`${r},${c}`) || currentOccupied.has(`${r+1},${c}`)) return false;
          return true;
      } else { // Horizontal
          if (c + 1 >= cols) return false;
          if (currentOccupied.has(`${r},${c}`) || currentOccupied.has(`${r},${c+1}`)) return false;
          return true;
      }
  };

  const makeMove = (r, c) => {
    if (winner) return;
    if (!canPlace(r, c, playerTurn, occupied)) return;

    const currentPlayer = playerTurn === 1 ? 'L' : 'R';
    const newOccupied = new Map(occupied);
    newOccupied.set(`${r},${c}`, currentPlayer);
    if (playerTurn === 1) {
        newOccupied.set(`${r+1},${c}`, currentPlayer);
    } else {
        newOccupied.set(`${r},${c+1}`, currentPlayer);
    }
    
    setOccupied(newOccupied);

    // History
    setHistory([...history, {
      player: currentPlayer,
      description: `Placed ${playerTurn === 1 ? 'Vertical' : 'Horizontal'} at (${r},${c})`
    }]);

    // Check Next Player Moves
    const nextPlayer = playerTurn === 1 ? 2 : 1;
    let hasMoves = false;
    
    // Scan all possible positions for next player
    // Optimization: Only scan if game not over? well we need to know if game IS over.
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (canPlace(i, j, nextPlayer, newOccupied)) {
                hasMoves = true;
                break;
            }
        }
        if (hasMoves) break;
    }

    if (!hasMoves) {
        setWinner(playerTurn);
    } else {
        setPlayerTurn(nextPlayer);
    }
  };

  const resetGame = () => {
    setOccupied(new Map());
    setPlayerTurn(1);
    setWinner(null);
    setHistory([]);
  };

  return {
    occupied,
    playerTurn,
    winner,
    history,
    makeMove,
    resetGame,
    canPlace // Export for UI helper
  };
};

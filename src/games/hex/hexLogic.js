import { useState, useCallback } from 'react';

// Grid logic
// We use axial coordinates (q, r)
// Constraints for rhombus board of size N:
// 0 <= q < N
// 0 <= r < N

export const getHexNeighbors = (q, r) => {
  const directions = [
    [1, 0], [1, -1], [0, -1],
    [-1, 0], [-1, 1], [0, 1]
  ];
  return directions.map(d => ({ q: q + d[0], r: r + d[1] }));
};

const checkWin = (board, player, size) => {
  // Player 'L' (Red/1) connects Left (q=0) to Right (q=size-1) ??
  // Wait, standard Hex:
  // Red connects Top-Bottom? Or Left-Right?
  // Let's standardise on our site:
  // L (Left player, first) connects Left side to Right side.
  // R (Right player, second) connects Top side to Bottom side.
  
  // L edges: q=0 and q=size-1
  // R edges: r=0 and r=size-1
  
  if (!player) return false;

  const visited = new Set();
  const queue = [];

  // Initialize queue with all occupied cells on the starting edge
  for (let i = 0; i < size; i++) {
    let startNode = null;
    if (player === 'L') {
      // Check column 0
      if (board[`0,${i}`] === 'L') startNode = { q: 0, r: i };
    } else {
      // Check row 0
      if (board[`${i},0`] === 'R') startNode = { q: i, r: 0 };
    }

    if (startNode) {
      queue.push(startNode);
      visited.add(`${startNode.q},${startNode.r}`);
    }
  }

  while (queue.length > 0) {
    const { q, r } = queue.shift();

    // Check if reached target edge
    if (player === 'L' && q === size - 1) return true;
    if (player === 'R' && r === size - 1) return true;

    const neighbors = getHexNeighbors(q, r);
    for (let n of neighbors) {
      // Check bounds
      if (n.q >= 0 && n.q < size && n.r >= 0 && n.r < size) {
        const key = `${n.q},${n.r}`;
        if (!visited.has(key) && board[key] === player) {
          visited.add(key);
          queue.push(n);
        }
      }
    }
  }

  return false;
};

export const useHexGame = (size = 11) => {
  const [board, setBoard] = useState({}); // Key: "q,r", Value: 'L' or 'R'
  const [isLTurn, setIsLTurn] = useState(true);
  const [winner, setWinner] = useState(null);
  const [history, setHistory] = useState([]);

  const makeMove = useCallback((q, r) => {
    if (winner || board[`${q},${r}`]) return;

    const currentPlayer = isLTurn ? 'L' : 'R';
    const newBoard = { ...board, [`${q},${r}`]: currentPlayer };
    setBoard(newBoard);

    // Record Move
    setHistory(prev => [...prev, {
      player: currentPlayer,
      description: `(${q},${r})`, // Coordinate notation
      q, r
    }]);

    // Check Win
    if (checkWin(newBoard, currentPlayer, size)) {
      setWinner(currentPlayer);
    } else {
      setIsLTurn(!isLTurn);
    }
  }, [board, isLTurn, winner, size]);

  const resetGame = () => {
    setBoard({});
    setIsLTurn(true);
    setWinner(null);
    setHistory([]);
  };

  return {
    board,
    isLTurn,
    winner,
    history,
    makeMove,
    resetGame,
    checkWin // Exported for potential external analysis
  };
};

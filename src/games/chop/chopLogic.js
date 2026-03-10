import { useState } from 'react';
import { analyzeNim } from '../../components/game/analysisUtils';

// Chop (Rectangle Reduction)
// Isomorphic to Nim with 2 heaps (width, height).
// BUT "Chop" usually implies you cut a grid. 
// Text says: "Consider an m x n position... move to a square one".
// This means reducing the larger dimension to match the smaller one is a winning move if m != n.
// e.g. 5x3 -> 3x3.
// This matches Nim sum of (m, n) being 0 iff m = n.
// So yes, it is Nim with 2 piles.

export const useChopGame = (initialWidth = 5, initialHeight = 3) => {
  const [dimensions, setDimensions] = useState({ width: initialWidth, height: initialHeight });
  const [playerTurn, setPlayerTurn] = useState(1);
  const [winner, setWinner] = useState(null);
  const [history, setHistory] = useState([]);

  const makeMove = (dimension, newSize) => {
    // dimension: 'width' or 'height'
    // newSize: must be < current size > 0? 
    // Usually can reduce to 0? 
    // If you reduce to 0, other dimension effectively becomes 0? No, 0xN implies one pile of N?
    // Let's assume standard Nim: Size can go to 0.
    
    if (winner) return;
    
    const currentSize = dimensions[dimension];
    if (newSize >= currentSize || newSize < 0) return;

    const newDimensions = { ...dimensions, [dimension]: newSize };
    setDimensions(newDimensions);

    // Record History
    const currentPlayer = playerTurn === 1 ? 'L' : 'R';
    setHistory([...history, {
      player: currentPlayer,
      description: `Chopped ${dimension === 'width' ? 'Width' : 'Height'} to ${newSize}`,
      moveNotation: `${dimension[0].toUpperCase()}${currentSize}→${newSize}`
    }]);

    // Check Win
    // If w=0 and h=0, current player made the last move validly?
    // Actually if you cut to 0x0, you win.
    if (newDimensions.width === 0 && newDimensions.height === 0) {
      setWinner(playerTurn);
    } else {
      setPlayerTurn(playerTurn === 1 ? 2 : 1);
    }
  };

  const resetGame = () => {
    setDimensions({ width: initialWidth, height: initialHeight });
    setPlayerTurn(1);
    setWinner(null);
    setHistory([]);
  };

  // Analysis
  // Map dimensions to Nim heaps
  const heaps = [dimensions.width, dimensions.height];
  const { currentValue, moves: nimMoves } = analyzeNim(heaps, playerTurn);
  
  // Transform Nim moves to Chop moves for display if needed
  // Nim move: H0-rem (Heap 0 remove X). H0 is Width.
  // Move: Width -> Width - X.
  const moves = nimMoves.map(m => {
      const isWidth = m.move.startsWith('H0');
      const removeAmount = parseInt(m.move.split('-')[1]);
      const dimName = isWidth ? 'Width' : 'Height';
      const currentVal = isWidth ? dimensions.width : dimensions.height;
      const newVal = currentVal - removeAmount;
      
      return {
          ...m,
          move: `${dimName} → ${newVal}`, // More readable "Width -> 2"
          description: `Reduce ${dimName} to ${newVal}`
      };
  });

  return {
    dimensions,
    playerTurn,
    winner,
    history,
    makeMove,
    resetGame,
    analysis: { currentValue, moves }
  };
};

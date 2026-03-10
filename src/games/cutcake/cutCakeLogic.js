import { useState } from 'react';

// Cut Cake Logic
// State: List of pieces { id, width, height }
// Partisan Game.

let pieceIdCounter = 0;

export const useCutCakeGame = (initialWidth = 4, initialHeight = 4) => {
  const [pieces, setPieces] = useState([{ id: pieceIdCounter++, width: initialWidth, height: initialHeight }]);
  const [playerTurn, setPlayerTurn] = useState(1); // 1 = L (Vertical), 2 = R (Horizontal)
  const [winner, setWinner] = useState(null);
  const [history, setHistory] = useState([]);

  // Memoization for values
  // Key: "w,h" -> Value string ?? Surreal number?
  // We'll just return raw options for now or simple evaluation.
  // 1xN (L can't move) -> Value is - (N-1) (free moves for R) => Integer -(N-1)?
  // Mx1 (R can't move) -> Value is M-1 (free moves for L).
  // MxN -> Complex.
  
  const makeMove = (pieceId, splitAt, axis) => {
    // axis: 'vertical' (L) or 'horizontal' (R)
    // splitAt: The size of the first new piece (e.g., width 1 means split at x=1)
    
    if (winner) return;
    
    // Validate Turn
    if (playerTurn === 1 && axis !== 'vertical') return;
    if (playerTurn === 2 && axis !== 'horizontal') return;

    const pieceIndex = pieces.findIndex(p => p.id === pieceId);
    if (pieceIndex === -1) return;
    const piece = pieces[pieceIndex];

    // Validate Split
    if (axis === 'vertical') {
        if (splitAt < 1 || splitAt >= piece.width) return;
    } else {
        if (splitAt < 1 || splitAt >= piece.height) return;
    }

    // Create New Pieces
    const newPieces = [...pieces];
    newPieces.splice(pieceIndex, 1); // Remove old

    if (axis === 'vertical') {
        newPieces.push(
            { id: pieceIdCounter++, width: splitAt, height: piece.height },
            { id: pieceIdCounter++, width: piece.width - splitAt, height: piece.height }
        );
    } else {
        newPieces.push(
            { id: pieceIdCounter++, width: piece.width, height: splitAt },
            { id: pieceIdCounter++, width: piece.width, height: piece.height - splitAt }
        );
    }

    setPieces(newPieces);

    // History
    const currentPlayer = playerTurn === 1 ? 'L' : 'R';
    setHistory([...history, {
      player: currentPlayer,
      description: `Cut ${piece.width}x${piece.height} ${axis}ly at ${splitAt}`
    }]);

    // Check Next Player Moves
    const nextPlayer = playerTurn === 1 ? 2 : 1;
    const canLMove = newPieces.some(p => p.width > 1);
    const canRMove = newPieces.some(p => p.height > 1);

    // Normal play: If next player has NO moves, Current Player Wins.
    const nextHasMoves = nextPlayer === 1 ? canLMove : canRMove;
    
    if (!nextHasMoves) {
        setWinner(playerTurn);
    } else {
        setPlayerTurn(nextPlayer);
    }
  };

  const resetGame = () => {
    setPieces([{ id: pieceIdCounter++, width: initialWidth, height: initialHeight }]);
    setPlayerTurn(1); // L starts usually?
    setWinner(null);
    setHistory([]);
  };

  return {
    pieces,
    playerTurn,
    winner,
    history,
    makeMove,
    resetGame
  };
};

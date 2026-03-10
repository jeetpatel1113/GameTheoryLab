import { useState } from 'react';

// Checkers Logic
// Board: 8x8.
// Players: 'R' (Red - Bottom - Moves Up - -1 row), 'B' (Black - Top - Moves Down - +1 row)
// NOTE: Usually Red starts? Or Black? 
// Standard US Checkers: Black moves first.
// We will let 'B' (Black) start.

const BOARD_SIZE = 8;

export const useCheckersGame = () => {
  // Initialize Board
  // 0-2 rows: Black pieces
  // 5-7 rows: Red pieces
  // Only on dark squares. (r+c) % 2 !== 0 (or === 1)
  const initBoard = () => {
    const board = Array(8).fill(null).map(() => Array(8).fill(null));
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if ((r + c) % 2 === 1) {
          if (r < 3) board[r][c] = { player: 'B', isKing: false };
          if (r > 4) board[r][c] = { player: 'R', isKing: false };
        }
      }
    }
    return board;
  };

  const [board, setBoard] = useState(initBoard());
  const [turn, setTurn] = useState('B'); // Black starts
  const [selectedPiece, setSelectedPiece] = useState(null); // {r, c}
  const [validMoves, setValidMoves] = useState([]); // Array of {r, c, isJump, jumpParams}
  const [winner, setWinner] = useState(null);
  const [history, setHistory] = useState([]);
  const [mustJumpFrom, setMustJumpFrom] = useState(null); // If inside multi-jump sequence

  // Directions
  // B moves DOWN (+1), R moves UP (-1)
  // Kings move both

  const isValidPos = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;

  // Helper to find all jumps for a player (for mandatory jump rule)
  const getAllJumps = (currentBoard, player) => {
      let jumps = [];
      for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
              const piece = currentBoard[r][c];
              if (piece && piece.player === player) {
                  const pieceJumps = getPieceMoves(currentBoard, r, c, piece, true); // only jumps
                  if (pieceJumps.length > 0) {
                      jumps.push({ r, c, moves: pieceJumps });
                  }
              }
          }
      }
      return jumps;
  };

  const getPieceMoves = (currentBoard, r, c, piece, jumpsOnly = false) => {
      const moves = [];
      const directions = [];
      
      if (piece.player === 'B' || piece.isKing) directions.push([1, -1], [1, 1]); // Down
      if (piece.player === 'R' || piece.isKing) directions.push([-1, -1], [-1, 1]); // Up

      directions.forEach(([dr, dc]) => {
          // Check Jump
          const jr = r + dr * 2;
          const jc = c + dc * 2;
          const mr = r + dr;
          const mc = c + dc;

          if (isValidPos(jr, jc)) {
              const midPiece = currentBoard[mr][mc];
              const targetPiece = currentBoard[jr][jc];
              if (midPiece && midPiece.player !== piece.player && !targetPiece) {
                  moves.push({ r: jr, c: jc, isJump: true, removed: { r: mr, c: mc } });
              }
          }

          // Check Step (only if !jumpsOnly)
          if (!jumpsOnly) {
              const nr = r + dr;
              const nc = c + dc;
              if (isValidPos(nr, nc) && !currentBoard[nr][nc]) {
                  moves.push({ r: nr, c: nc, isJump: false });
              }
          }
      });
      return moves;
  };

  const handleSelect = (r, c) => {
      if (winner) return;
      
      // If we are in a multi-jump sequence, can only select that piece
      if (mustJumpFrom && (mustJumpFrom.r !== r || mustJumpFrom.c !== c)) return;

      const piece = board[r][c];
      if (!piece || piece.player !== turn) return;

      // Check Mandatory Jumps
      // If ANY piece can jump, we MUST jump.
      // Ideally we find jumps for ALL pieces.
      const allJumps = getAllJumps(board, turn);
      const isAnyJumpAvailable = allJumps.length > 0;

      // If jumps available, this piece MUST have a jump to be selected
      let moves = getPieceMoves(board, r, c, piece);
      
      if (isAnyJumpAvailable) {
          // Filter moves to only jumps
          moves = moves.filter(m => m.isJump);
          if (moves.length === 0) return; // Cannot select this piece if it can't jump but others can
      }

      setSelectedPiece({ r, c });
      setValidMoves(moves);
  };

  const handleMove = (tr, tc) => { // target r, c
      if (!selectedPiece) return;
      
      const move = validMoves.find(m => m.r === tr && m.c === tc);
      if (!move) return;

      const newBoard = board.map(row => [...row]);
      const piece = newBoard[selectedPiece.r][selectedPiece.c];
      
      // Move
      newBoard[selectedPiece.r][selectedPiece.c] = null;
      newBoard[tr][tc] = piece;

      // Capture
      if (move.isJump) {
          newBoard[move.removed.r][move.removed.c] = null;
      }

      // Promotion
      let promoted = false;
      if (piece.player === 'B' && tr === 7 && !piece.isKing) {
          piece.isKing = true;
          promoted = true;
      }
      if (piece.player === 'R' && tr === 0 && !piece.isKing) {
          piece.isKing = true;
          promoted = true;
      }

      setBoard(newBoard);
      
      // Log History
      setHistory([...history, {
          player: turn,
          description: `${move.isJump ? 'Jump' : 'Move'} to (${tr},${tc})`
      }]);

      // Multi-jump check
      if (move.isJump && !promoted) { // Promoted pieces stop turn standard rule? 
          // Check if same piece can jump again
          const furtherJumps = getPieceMoves(newBoard, tr, tc, piece, true); // Jumps only
          if (furtherJumps.length > 0) {
              setMustJumpFrom({ r: tr, c: tc });
              setSelectedPiece({ r: tr, c: tc });
              setValidMoves(furtherJumps);
              return; // Turn continues
          }
      }

      // End Turn
      endTurn(newBoard);
  };

  const endTurn = (finalBoard) => {
      setSelectedPiece(null);
      setValidMoves([]);
      setMustJumpFrom(null);
      
      const nextTurn = turn === 'B' ? 'R' : 'B';
      
      // Win Check: Does next player have pieces?
      const hasNextPieces = finalBoard.some(row => row.some(p => p && p.player === nextTurn));
      
      // If yes, do they have moves?
      // Optimization: We could just check this on their turn start or declare draw.
      // But standard checkers: lose if no moves.
      
      let hasMoves = false;
      if (hasNextPieces) {
          // Check if any move possible
          for (let r = 0; r < 8; r++) {
              for (let c = 0; c < 8; c++) {
                  const p = finalBoard[r][c];
                  if (p && p.player === nextTurn) {
                      if (getPieceMoves(finalBoard, r, c, p).length > 0) {
                          hasMoves = true;
                          break;
                      }
                  }
              }
              if (hasMoves) break;
          }
      }

      if (!hasNextPieces || !hasMoves) {
          setWinner(turn); // Current player wins if opponent can't move
      } else {
          setTurn(nextTurn);
      }
  };

  const resetGame = () => {
      setBoard(initBoard());
      setTurn('B');
      setWinner(null);
      setHistory([]);
      setSelectedPiece(null);
      setValidMoves([]);
      setMustJumpFrom(null);
  };

  return {
      board,
      turn,
      winner,
      history,
      selectedPiece,
      validMoves,
      handleSelect,
      handleMove,
      resetGame
  };
};

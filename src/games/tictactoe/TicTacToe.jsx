import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, History as HistoryIcon } from 'lucide-react';
import GameHistory from '../../components/game/GameHistory';
import GameTree from '../../components/game/GameTree';
import { evaluateTicTacToeState, analyzeTicTacToe } from '../../components/game/analysisUtils';
import './TicTacToe.css';

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  // Standard X/O for Tic Tac Toe
  const [isXTurn, setIsXTurn] = useState(true);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const calculateWinner = (squares) => {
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

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every(Boolean);
  const status = winner 
    ? `Winner: ${winner}` 
    : isDraw 
      ? "It's a Draw!" 
      : `Next Player: ${isXTurn ? 'X' : 'O'}`;
    
  // Analysis
  const currentStateValue = evaluateTicTacToeState(board) || '00'; // Evaluate theoretical value
  const nextMoves = analyzeTicTacToe(board, isXTurn);

  const handleClick = (i) => {
    if (board[i] || winner) return;
    const newBoard = [...board];
    const currentPlayer = isXTurn ? 'X' : 'O';
    newBoard[i] = currentPlayer;
    setBoard(newBoard);
    
    // Add to history
    const row = Math.floor(i / 3) + 1;
    const col = (i % 3) + 1;
    setHistory([...history, {
      player: currentPlayer,
      description: `(${row},${col})`
    }]);

    setIsXTurn(!isXTurn);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
    setHistory([]);
  };

  return (
    <div className="tictactoe-container">
      <div className="game-header">
        <h1>Tic Tac Toe</h1>
        <div className={`status ${winner ? 'winner-text' : ''}`}>{status}</div>
        <div className="controls-row">
          <button onClick={() => setShowHistory(true)} className="reset-btn" title="View History">
            <HistoryIcon size={20} /> History
          </button>
          <button onClick={resetGame} className="reset-btn" aria-label="Reset Game">
            <RotateCcw size={20} /> Reset
          </button>
        </div>
      </div>

      <GameHistory 
        isOpen={showHistory} 
        onClose={() => setShowHistory(false)} 
        history={history} 
      />

      <div className="board">
        {board.map((square, i) => (
          <motion.div
            key={i}
            className={`square ${square ? 'filled' : ''} ${!square && !winner ? 'clickable' : ''}`}
            onClick={() => handleClick(i)}
            whileHover={!square && !winner ? { scale: 0.98, backgroundColor: "rgba(255,255,255,0.1)" } : {}}
            whileTap={!square && !winner ? { scale: 0.95 } : {}}
          >
            <AnimatePresence>
              {square && (
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={square === 'X' ? 'x-marker' : 'o-marker'}
                >
                  {square}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
      
      {winner && (
        <motion.div 
          className="winner-overlay"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
           <h2>{winner} Wins!</h2>
           <button onClick={resetGame} className="btn btn-primary">Play Again</button>
        </motion.div>
      )}
      
      <GameTree 
        currentValue={currentStateValue}
        moves={nextMoves}
      />
    </div>
  );
};

export default TicTacToe;

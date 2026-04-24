import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, History as HistoryIcon, Settings } from 'lucide-react';
import AnalysisDrawer from '../../components/game/AnalysisDrawer';
import { useChompGame } from './chompLogic';
import './Chomp.css';

const Chomp = () => {
  const [rows, setRows] = useState(4);
  const [cols, setCols] = useState(6);
  const [isConfiguring, setIsConfiguring] = useState(false);
  const { rowLengths, playerTurn, winner, history, makeMove, resetGame } = useChompGame(rows, cols);
  const [showHistory, setShowHistory] = useState(false);
  const [hoveredCell, setHoveredCell] = useState(null);

  const startNewGame = () => {
    setIsConfiguring(false);
    // Force reset by remounting or logic hook ensures effect?
    // useChompGame doesn't auto-reset on prop change unless we use a key or effect.
    // simpler:
    window.location.reload();
  };

  const handleMouseEnter = (r, c) => {
    if (!winner) setHoveredCell({ r, c });
  };

  const handleMouseLeave = () => {
    setHoveredCell(null);
  };

  const handleClick = (r, c) => {
    makeMove(r, c);
    setHoveredCell(null);
  };

  return (
    <div className="chomp-container">
      <div className="game-header">
        <h1>Chomp</h1>
        <div className={`status ${winner ? 'winner-text' : ''} status-${playerTurn === 1 ? 'l' : 'r'}`}>
          {winner 
            ? `Winner: ${winner === 1 ? 'L (Blue)' : 'R (Red)'}!` 
            : `Turn: ${playerTurn === 1 ? 'L (Blue)' : 'R (Red)'}`}
        </div>
        <div className="controls-row">
          <button onClick={() => setIsConfiguring(!isConfiguring)} className="reset-btn" title="Settings">
            <Settings size={20} />
          </button>
          <button onClick={() => setShowHistory(true)} className="reset-btn" title="View Analysis">
            <HistoryIcon size={20} />
          </button>
          <button onClick={resetGame} className="reset-btn" title="Reset">
            <RotateCcw size={20} />
          </button>
        </div>
      </div>

      <AnalysisDrawer 
        isOpen={showHistory} 
        onClose={() => setShowHistory(false)} 
        history={history} 
        currentValue={undefined}
        moves={[]}
      />

      {isConfiguring && (
        <div className="config-panel">
           <div className="config-row">
             <span>Rows: {rows}</span>
             <button onClick={() => setRows(Math.max(2, rows - 1))}>-</button>
             <button onClick={() => setRows(Math.min(8, rows + 1))}>+</button>
           </div>
           <div className="config-row">
             <span>Cols: {cols}</span>
             <button onClick={() => setCols(Math.max(2, cols - 1))}>-</button>
             <button onClick={() => setCols(Math.min(10, cols + 1))}>+</button>
           </div>
           <button className="btn btn-primary" onClick={startNewGame}>New Game</button>
        </div>
      )}

      <div className="chocolate-board">
        {Array.from({ length: rows }).map((_, r) => (
          <div key={r} className="chocolate-row">
            {Array.from({ length: cols }).map((_, c) => {
              // Is this cell part of the current board?
              const exists = c < rowLengths[r];
              
              if (!exists) return <div key={c} className="cell-placeholder" />;

              const isPoison = r === 0 && c === 0;
              
              // Hover logic: If hoveredCell is (hr, hc), 
              // this cell (r, c) will be eaten if r >= hr AND c >= hc
              const willBeEaten = hoveredCell && !isPoison && 
                                  r >= hoveredCell.r && c >= hoveredCell.c;

              return (
                <motion.div
                  key={c}
                  className={`chocolate-cell ${isPoison ? 'poison' : ''} ${willBeEaten ? 'will-eat' : ''}`}
                  onClick={() => handleClick(r, c)}
                  onMouseEnter={() => handleMouseEnter(r, c)}
                  onMouseLeave={handleMouseLeave}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  whileHover={!winner && !willBeEaten ? { scale: 1.05 } : {}}
                >
                  {isPoison && <span>☠️</span>}
                </motion.div>
              );
            })}
          </div>
        ))}
      </div>
      
      <div className="game-instructions">
        <p>Eat the chocolate! Click a square to eat it and everything above and to the right.</p>
        <p>Avoid eating the <strong>Poison</strong> ☠️ at the bottom left!</p>
      </div>
    </div>
  );
};

export default Chomp;

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, History as HistoryIcon, Crown } from 'lucide-react';
import AnalysisDrawer from '../../components/game/AnalysisDrawer';
import { useCheckersGame } from './checkersLogic';
import './Checkers.css';

const Checkers = () => {
  const { 
      board, turn, winner, history, selectedPiece, validMoves, 
      handleSelect, handleMove, resetGame 
  } = useCheckersGame();
  
  const [showHistory, setShowHistory] = useState(false);

  return (
    <div className="checkers-container">
      <div className="game-header">
        <h1>Checkers</h1>
        <div className={`status ${winner ? 'winner-text' : ''} status-${turn === 'B' ? 'black' : 'red'}`}>
          {winner 
            ? `Winner: ${winner === 'B' ? 'Black' : 'Red'}!` 
            : `Turn: ${turn === 'B' ? 'Black' : 'Red'}`}
        </div>
        <div className="controls-row">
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

      <div className="checkers-board">
          {board.map((row, r) => (
              <div key={r} className="checkers-row">
                  {row.map((piece, c) => {
                      const isDark = (r + c) % 2 === 1;
                      const isSelected = selectedPiece && selectedPiece.r === r && selectedPiece.c === c;
                      const move = validMoves.find(m => m.r === r && m.c === c);
                      const isMoveOption = !!move;

                      return (
                          <div 
                              key={c} 
                              className={`checkers-cell ${isDark ? 'dark' : 'light'} ${isMoveOption ? 'valid-move' : ''}`}
                              onClick={() => {
                                  if (isMoveOption) handleMove(r, c);
                                  else if (isDark) handleSelect(r, c);
                              }}
                          >
                              {/* Move Highlight Dot */}
                              {isMoveOption && <div className="move-dot" />}

                              {piece && (
                                  <motion.div 
                                      className={`checker-piece ${piece.player === 'B' ? 'black' : 'red'} ${isSelected ? 'selected' : ''}`}
                                      layoutId={`p-${r}-${c}`} /* Simple move anim for distinct items? Hard for captures. */
                                      /* Better: don't use layoutId for generic grid if indices change pieces. 
                                         Just animate presence. */
                                      initial={{ scale: 0.8, opacity: 0 }}
                                      animate={{ scale: 1, opacity: 1 }}
                                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                  >
                                      {piece.isKing && <Crown size={24} color={piece.player === 'B' ? 'gold' : 'gold'} />}
                                  </motion.div>
                              )}
                          </div>
                      );
                  })}
              </div>
          ))}
      </div>
    </div>
  );
};

export default Checkers;

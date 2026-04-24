import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, History as HistoryIcon, Settings } from 'lucide-react';
import AnalysisDrawer from '../../components/game/AnalysisDrawer';
import { useCutCakeGame } from './cutCakeLogic';
import './CutCake.css';

const CutCakeBoard = ({ width, height, onReset }) => {
  const { pieces, playerTurn, winner, history, makeMove, resetGame } = useCutCakeGame(width, height);
  const [showHistory, setShowHistory] = useState(false);
  const [hoveredSplit, setHoveredSplit] = useState(null);

  return (
    <div className="cutcake-game">
      <div className="game-header">
        <h1>Cut Cake</h1>
        <div className={`status ${winner ? 'winner-text' : ''} status-${playerTurn === 1 ? 'l' : 'r'}`}>
          {winner 
            ? `Winner: ${winner === 1 ? 'L (Blue)' : 'R (Red)'}!` 
            : `Turn: ${playerTurn === 1 ? 'L (Blue)' : 'R (Red)'}`}
        </div>
        <div className="controls-row">
          <button onClick={() => onReset(true)} className="reset-btn" title="Settings">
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

      {/* Visual Guide */}
      <div className="guide-text">
          {playerTurn === 1 && <span className="text-l">Cut Vertically</span>}
          {playerTurn === 2 && <span className="text-r">Cut Horizontally</span>}
      </div>

      <div className="cake-board">
          <AnimatePresence>
              {pieces.map(piece => (
                  <motion.div 
                      key={piece.id}
                      layoutId={piece.id}
                      className="cake-piece"
                      style={{
                          width: piece.width * 60,
                          height: piece.height * 60,
                      }}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  >
                      {/* Render Split Handles with Visual Dots */}
                      {/* Vertical Handles (L) */}
                      {playerTurn === 1 && !winner && piece.width > 1 && Array.from({ length: piece.width - 1 }).map((_, i) => {
                          const x = i + 1;
                          const isHovered = hoveredSplit && hoveredSplit.pieceId === piece.id && hoveredSplit.axis === 'vertical' && hoveredSplit.val === x;
                          
                          return (
                              <div
                                  key={`v-${x}`}
                                  className={`split-handle vertical ${isHovered ? 'hovered' : ''}`}
                                  style={{ left: x * 60 }}
                                  onMouseEnter={() => setHoveredSplit({ pieceId: piece.id, val: x, axis: 'vertical' })}
                                  onMouseLeave={() => setHoveredSplit(null)}
                                  onClick={() => {
                                      makeMove(piece.id, x, 'vertical');
                                      setHoveredSplit(null);
                                  }}
                              >
                                  {Array.from({ length: piece.height + 1 }).map((_, j) => (
                                      <div key={j} className="cut-dot" style={{ top: j * 60 - 2 }} />
                                  ))}
                              </div>
                          );
                      })}

                      {/* Horizontal Handles (R) */}
                      {playerTurn === 2 && !winner && piece.height > 1 && Array.from({ length: piece.height - 1 }).map((_, i) => {
                          const y = i + 1;
                          const isHovered = hoveredSplit && hoveredSplit.pieceId === piece.id && hoveredSplit.axis === 'horizontal' && hoveredSplit.val === y;
                          
                          return (
                              <div
                                  key={`h-${y}`}
                                  className={`split-handle horizontal ${isHovered ? 'hovered' : ''}`}
                                  style={{ top: y * 60 }}
                                  onMouseEnter={() => setHoveredSplit({ pieceId: piece.id, val: y, axis: 'horizontal' })}
                                  onMouseLeave={() => setHoveredSplit(null)}
                                  onClick={() => {
                                      makeMove(piece.id, y, 'horizontal');
                                      setHoveredSplit(null);
                                  }}
                              >
                                  {Array.from({ length: piece.width + 1 }).map((_, j) => (
                                      <div key={j} className="cut-dot" style={{ left: j * 60 - 2 }} />
                                  ))}
                              </div>
                          );
                      })}
                      
                      <svg className="piece-grid" width="100%" height="100%">
                          <defs>
                              <pattern id={`grid-${piece.id}`} width="60" height="60" patternUnits="userSpaceOnUse">
                                  <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" strokeDasharray="4 4"/>
                              </pattern>
                          </defs>
                          <rect width="100%" height="100%" fill={`url(#grid-${piece.id})`} />
                      </svg>
                  </motion.div>
              ))}
          </AnimatePresence>
      </div>
    </div>
  );
};

const CutCake = () => {
  const [config, setConfig] = useState({ width: 4, height: 4 });
  const [gameKey, setGameKey] = useState(0);
  const [isConfiguring, setIsConfiguring] = useState(false);

  const startNewGame = () => {
      setIsConfiguring(false);
      setGameKey(k => k + 1);
  };

  return (
    <div className="cutcake-container">
      {isConfiguring ? (
          <div className="config-panel">
              <h2>Set Dimensions</h2>
              <div className="config-row">
                  <span>Width: {config.width}</span>
                  <button onClick={() => setConfig(p => ({...p, width: Math.max(1, p.width-1)}))}>-</button>
                  <button onClick={() => setConfig(p => ({...p, width: Math.min(8, p.width+1)}))}>+</button>
              </div>
              <div className="config-row">
                  <span>Height: {config.height}</span>
                  <button onClick={() => setConfig(p => ({...p, height: Math.max(1, p.height-1)}))}>-</button>
                  <button onClick={() => setConfig(p => ({...p, height: Math.min(8, p.height+1)}))}>+</button>
              </div>
              <button className="btn btn-primary" onClick={startNewGame}>Start Game</button>
          </div>
      ) : (
          <CutCakeBoard 
            key={gameKey} 
            width={config.width} 
            height={config.height} 
            onReset={() => setIsConfiguring(true)}
          />
      )}
    </div>
  );
};

export default CutCake;

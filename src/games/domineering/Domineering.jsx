import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, History as HistoryIcon, Settings } from 'lucide-react';
import AnalysisDrawer from '../../components/game/AnalysisDrawer';
import { useDomineeringGame } from './domineeringLogic';
import './Domineering.css';

const Domineering = () => {
  const [config, setConfig] = useState({ rows: 4, cols: 4 });
  const [isConfiguring, setIsConfiguring] = useState(false);
  const { occupied, playerTurn, winner, history, makeMove, resetGame, canPlace } = useDomineeringGame(config.rows, config.cols);
  const [showHistory, setShowHistory] = useState(false);
  const [hoveredCell, setHoveredCell] = useState(null); // { r, c }

  const startNewGame = () => {
      setIsConfiguring(false);
      window.location.reload();
  };

  return (
    <div className="domineering-container">
      <div className="game-header">
        <h1>Domineering</h1>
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
                  <span>Rows: {config.rows}</span>
                  <button onClick={() => setConfig(p => ({...p, rows: Math.max(2, p.rows-1)}))}>-</button>
                  <button onClick={() => setConfig(p => ({...p, rows: Math.min(8, p.rows+1)}))}>+</button>
              </div>
              <div className="config-row">
                  <span>Cols: {config.cols}</span>
                  <button onClick={() => setConfig(p => ({...p, cols: Math.max(2, p.cols-1)}))}>-</button>
                  <button onClick={() => setConfig(p => ({...p, cols: Math.min(10, p.cols+1)}))}>+</button>
              </div>
              <button className="btn btn-primary" onClick={startNewGame}>New Game</button>
          </div>
      )}

      {/* Visual Guide */}
      <div className="guide-text">
          {playerTurn === 1 && <span className="text-l">Place Vertical</span>}
          {playerTurn === 2 && <span className="text-r">Place Horizontal</span>}
      </div>

      <div 
          className="domineering-board"
          style={{
              gridTemplateRows: `repeat(${config.rows}, 50px)`,
              gridTemplateColumns: `repeat(${config.cols}, 50px)`
          }}
      >
          {Array.from({ length: config.rows * config.cols }).map((_, i) => {
              const r = Math.floor(i / config.cols);
              const c = i % config.cols;
              const owner = occupied.get(`${r},${c}`);
              const isOccupied = !!owner;
              
              // Determine if this cell is part of a placed domino for styling?
              // Simple "occupied" style is enough for now, or check adjacency for connected look.
              
              // Hover Logic
              // If hovering (r,c) and it's a valid start for a domino
              let isPreview = false;
              if (hoveredCell && !winner && !isOccupied) {
                  // Check if this cell is the 'primary' hover target
                  if (hoveredCell.r === r && hoveredCell.c === c) {
                      isPreview = canPlace(r, c, playerTurn, occupied);
                  }
                  // Check if this cell is the 'secondary' part of the domino
                  else {
                      if (playerTurn === 1) { // Vertical
                          if (hoveredCell.c === c && hoveredCell.r === r - 1) {
                              isPreview = canPlace(r-1, c, playerTurn, occupied);
                          }
                      } else { // Horizontal
                          if (hoveredCell.r === r && hoveredCell.c === c - 1) {
                              isPreview = canPlace(r, c-1, playerTurn, occupied);
                          }
                      }
                  }
              }

              return (
                  <div
                      key={i}
                      className={`dom-cell ${isOccupied ? `occupied ${owner}` : ''} ${isPreview ? 'preview' : ''}`}
                      onMouseEnter={() => setHoveredCell({ r, c })}
                      onMouseLeave={() => setHoveredCell(null)}
                      onClick={() => makeMove(r, c)}
                  ></div>
              );
          })}
      </div>
    </div>
  );
};

export default Domineering;

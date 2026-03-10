import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, History as HistoryIcon, Settings } from 'lucide-react';
import GameHistory from '../../components/game/GameHistory';
import GameTree from '../../components/game/GameTree';
import { useBricksGame } from './bricksLogic';
import './Bricks.css';

const Bricks = () => {
  const [initialBricks, setInitialBricks] = useState(15);
  const [isConfiguring, setIsConfiguring] = useState(false);
  const { brickCount, playerTurn, winner, history, makeMove, resetGame, analysis } = useBricksGame(initialBricks);
  const [showHistory, setShowHistory] = useState(false);

  const updateConfig = (val) => {
      setInitialBricks(Math.max(3, Math.min(30, initialBricks + val)));
  };

  const restart = () => {
      setIsConfiguring(false);
      resetGame();
  };

  return (
    <div className="bricks-container">
      <div className="game-header">
        <h1>Pick Up Bricks</h1>
        <div className={`status ${winner ? 'winner-text' : ''} status-${playerTurn === 1 ? 'l' : 'r'}`}>
          {winner 
            ? `Winner: ${winner === 1 ? 'L (Blue)' : 'R (Red)'}!` 
            : `Turn: ${playerTurn === 1 ? 'L (Blue)' : 'R (Red)'}`}
        </div>
        <div className="controls-row">
          <button onClick={() => setIsConfiguring(!isConfiguring)} className="reset-btn" title="Settings">
            <Settings size={20} />
          </button>
          <button onClick={() => setShowHistory(true)} className="reset-btn" title="History">
            <HistoryIcon size={20} />
          </button>
          <button onClick={resetGame} className="reset-btn" title="Reset">
            <RotateCcw size={20} />
          </button>
        </div>
      </div>

      <GameHistory isOpen={showHistory} onClose={() => setShowHistory(false)} history={history} />

      {isConfiguring && (
          <div className="config-panel">
              <div className="config-row">
                  <span>Start Bricks: {initialBricks}</span>
                  <button onClick={() => updateConfig(-1)}>-</button>
                  <button onClick={() => updateConfig(1)}>+</button>
              </div>
              <button className="btn btn-primary" onClick={restart}>New Limit</button>
          </div>
      )}

      <div className="wall-container">
          <AnimatePresence>
              {Array.from({ length: brickCount }).map((_, i) => (
                  <motion.div
                      key={i} /* Simple index key OK for simple stack reduction */
                      className="brick"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0, opacity: 0, y: -20 }}
                      layout
                  />
              ))}
          </AnimatePresence>
      </div>
      
      <div className="count-display">{brickCount} Bricks Left</div>

      <div className="actions-row">
          <button 
            className="btn btn-primary action-btn"
            disabled={winner || brickCount < 1}
            onClick={() => makeMove(1)}
          >
            Take 1
          </button>
          <button 
            className="btn btn-primary action-btn"
            disabled={winner || brickCount < 2}
            onClick={() => makeMove(2)}
          >
            Take 2
          </button>
      </div>

      <GameTree currentValue={analysis.currentValue} moves={analysis.moves} />
      
      <div className="game-instructions">
        <p>Take 1 or 2 bricks. The player to take the last brick wins!</p>
      </div>
    </div>
  );
};

export default Bricks;

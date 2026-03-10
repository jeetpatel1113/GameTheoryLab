import { motion } from 'framer-motion';
import './GameTree.css';

const GameTree = ({ currentValue, moves, onMoveHover, onMoveClick }) => {
  return (
    <div className="game-tree-container">
      <h3>Strategic Analysis</h3>
      
      <div className="current-state-card">
        <span className="state-label">Current Position:</span>
        <span className={`state-value value-${currentValue}`}>
          {currentValue}
        </span>
        <span className="state-meaning">
          {currentValue === '+-' && "Left (Player 1) Wins"}
          {currentValue === '-+' && "Right (Player 2) Wins"}
          {currentValue === '00' && "Draw"}
        </span>
      </div>

      <div className="next-moves-list">
        <h4>Possible Moves</h4>
        {moves.length === 0 ? (
           <p>Game Over</p>
        ) : (
          <div className="moves-grid">
             {moves.map((m, i) => (
               <motion.button
                 key={i}
                 className={`tree-node value-${m.value} ${m.isWinningMove ? 'winning-move' : ''}`}
                 whileHover={{ scale: 1.05 }}
                 onClick={() => onMoveClick && onMoveClick(m)}
               >
                 <span className="node-move">{m.move}</span>
                 <span className="node-value">{m.value}</span>
               </motion.button>
             ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GameTree;

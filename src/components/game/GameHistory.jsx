import { motion, AnimatePresence } from 'framer-motion';
import { X, History } from 'lucide-react';
import './GameHistory.css';

const GameHistory = ({ isOpen, onClose, history, moveRenderer }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="history-panel"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        >
          <div className="history-header">
            <h3>Game History</h3>
            <button onClick={onClose} className="close-btn">
              <X size={20} />
            </button>
          </div>
          <div className="history-content">
            {history.length === 0 ? (
              <p className="no-history">No moves yet.</p>
            ) : (
              <table className="history-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>L</th>
                    <th>R</th>
                  </tr>
                </thead>
                <tbody>
                  {history.reduce((acc, move, i) => {
                    if (i % 2 === 0) {
                      acc.push({ turn: Math.floor(i / 2) + 1, L: move, R: null });
                    } else {
                      acc[acc.length - 1].R = move;
                    }
                    return acc;
                  }, []).map((row) => (
                    <tr key={row.turn}>
                      <td className="turn-number">{row.turn}</td>
                      <td className="move-cell player-l-cell">
                        {row.L && (moveRenderer ? moveRenderer(row.L) : row.L.description)}
                      </td>
                      <td className="move-cell player-r-cell">
                        {row.R && (moveRenderer ? moveRenderer(row.R) : row.R.description)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default GameHistory;

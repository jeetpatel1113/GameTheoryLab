import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, History, LineChart } from 'lucide-react';
import GameTree from './GameTree';
import './AnalysisDrawer.css';

const AnalysisDrawer = ({ isOpen, onClose, history, moveRenderer, currentValue, moves }) => {
  const [activeTab, setActiveTab] = useState('history');

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="analysis-drawer"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        >
          <div className="drawer-header">
            <div className="drawer-tabs">
              <button 
                className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
                onClick={() => setActiveTab('history')}
              >
                <History size={16} /> History
              </button>
              <button 
                className={`tab-btn ${activeTab === 'analysis' ? 'active' : ''}`}
                onClick={() => setActiveTab('analysis')}
              >
                <LineChart size={16} /> Analysis
              </button>
            </div>
            <button onClick={onClose} className="close-btn">
              <X size={20} />
            </button>
          </div>
          
          <div className="drawer-content">
            {activeTab === 'history' && (
              <div className="history-section">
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
            )}

            {activeTab === 'analysis' && (
              <div className="analysis-section">
                 <GameTree currentValue={currentValue} moves={moves} />
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AnalysisDrawer;

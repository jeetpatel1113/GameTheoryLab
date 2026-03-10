import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Settings, Plus, Minus, History as HistoryIcon } from 'lucide-react';
import GameHistory from '../../components/game/GameHistory';
import GameTree from '../../components/game/GameTree';
import { analyzeNim } from '../../components/game/analysisUtils';
import './Nim.css';

const Nim = () => {
  // Game State
  const [heaps, setHeaps] = useState([3, 4, 5]);
  // Player L (1) and R (2) - keeping internal logic 1/2 but displaying L/R
  const [playerTurn, setPlayerTurn] = useState(1);
  const [winner, setWinner] = useState(null);
  const [selectedHeap, setSelectedHeap] = useState(null);
  const [itemsToRemove, setItemsToRemove] = useState(0);

  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  // Configuration State
  const [isConfiguring, setIsConfiguring] = useState(false);
  const [configHeaps, setConfigHeaps] = useState([3, 4, 5]);

  const MAX_HEAPS = 5;
  const MAX_ITEMS = 10;

  // --- Game Logic ---

  const handleSelectHeap = (index) => {
    if (winner) return;
    if (selectedHeap === null || selectedHeap === index) {
      setSelectedHeap(index);
    } else {
      setSelectedHeap(index);
      setItemsToRemove(0);
    }
  };

  const handleItemClick = (heapIndex, count) => {
    if (winner) return;
    if (selectedHeap !== null && selectedHeap !== heapIndex) {
      setSelectedHeap(heapIndex);
      setItemsToRemove(count);
    } else {
      setSelectedHeap(heapIndex);
      setItemsToRemove(count);
    }
  };

  const confirmMove = () => {
    // FIX: Explicitly check for null because index 0 is falsy
    if (selectedHeap === null || itemsToRemove === 0) return;
    
    const newHeaps = [...heaps];
    newHeaps[selectedHeap] -= itemsToRemove;
    setHeaps(newHeaps);
    
    // Add to history
    const currentPlayer = playerTurn === 1 ? 'L' : 'R';
    setHistory([...history, {
      player: currentPlayer,
      description: `H${selectedHeap}-${itemsToRemove}`,
      heapIndex: selectedHeap,
      count: itemsToRemove
    }]);

    const isGameOver = newHeaps.every(h => h === 0);
    
    if (isGameOver) {
      setWinner(playerTurn); // Winner is current player (Normal Play)
    } else {
      setPlayerTurn(playerTurn === 1 ? 2 : 1);
    }
    
    setSelectedHeap(null);
    setItemsToRemove(0);
  };

  const resetGame = () => {
    setHeaps([...configHeaps]);
    setPlayerTurn(1);
    setWinner(null);
    setSelectedHeap(null);
    setItemsToRemove(0);
    setHistory([]);
  };

  // --- Configuration Logic ---

  const addHeap = () => {
    if (configHeaps.length < MAX_HEAPS) {
      setConfigHeaps([...configHeaps, 3]);
    }
  };

  const removeHeap = () => {
    if (configHeaps.length > 1) {
      setConfigHeaps(configHeaps.slice(0, -1));
    }
  };

  const updateHeapSize = (index, delta) => {
    const newConfig = [...configHeaps];
    newConfig[index] = Math.min(Math.max(1, newConfig[index] + delta), MAX_ITEMS);
    setConfigHeaps(newConfig);
  };

  const startGameFromConfig = () => {
    setIsConfiguring(false);
    resetGame();
  };

  const randomizeConfig = () => {
    const count = Math.floor(Math.random() * 3) + 3; // 3 to 5 heaps
    const newHeaps = Array.from({ length: count }, () => Math.floor(Math.random() * 7) + 1);
    setConfigHeaps(newHeaps);
  };

  // Analysis
  const { currentValue, moves } = analyzeNim(heaps, playerTurn);

  return (
    <div className="nim-container">
      <div className="game-header">
        <h1>Nim</h1>
        {!isConfiguring && (
          <div className="status">
            {winner ? (
              <span className="winner-text">Player {winner === 1 ? 'L' : 'R'} Wins!</span>
            ) : (
              <span>Player {playerTurn === 1 ? 'L' : 'R'}'s Turn</span>
            )}
          </div>
        )}
        
        <div className="header-controls">
          <button onClick={() => setShowHistory(true)} className="reset-btn" title="View History">
            <HistoryIcon size={20} />
          </button>
          <button onClick={() => setIsConfiguring(!isConfiguring)} className="reset-btn" title="Configure Game">
            <Settings size={20} />
          </button>
          <button onClick={resetGame} className="reset-btn" title="Reset Game">
            <RotateCcw size={20} /> Reset
          </button>
        </div>
      </div>

      <GameHistory 
        isOpen={showHistory} 
        onClose={() => setShowHistory(false)} 
        history={history} 
      />

      {isConfiguring ? (
        <motion.div 
          className="config-panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2>Game Setup</h2>
          <div className="config-heaps">
            {configHeaps.map((size, i) => (
              <div key={i} className="config-heap-item">
                <span>Heap {i}</span>
                <div className="heap-controls">
                  <button onClick={() => updateHeapSize(i, -1)} disabled={size <= 1}><Minus size={14} /></button>
                  <span className="heap-size-display">{size}</span>
                  <button onClick={() => updateHeapSize(i, 1)} disabled={size >= MAX_ITEMS}><Plus size={14} /></button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="config-actions">
             <button onClick={addHeap} disabled={configHeaps.length >= MAX_HEAPS} className="btn btn-secondary">Add Heap</button>
             <button onClick={removeHeap} disabled={configHeaps.length <= 1} className="btn btn-secondary">Remove Heap</button>
             <button onClick={randomizeConfig} className="btn btn-secondary">Randomize</button>
          </div>

          <button onClick={startGameFromConfig} className="btn btn-primary start-btn">Start Game</button>
        </motion.div>
      ) : (
        <>
          <div className="heaps-container">
            {heaps.map((heapSize, heapIndex) => (
              <div 
                key={heapIndex} 
                className={`heap ${selectedHeap === heapIndex ? 'selected-heap' : ''} ${selectedHeap !== null && selectedHeap !== heapIndex ? 'dimmed' : ''}`}
                onClick={() => !winner && handleSelectHeap(heapIndex)}
              >
                {Array.from({ length: heapSize }).map((_, itemIndex) => {
                  const isSelectedToRemove = selectedHeap === heapIndex && itemIndex < itemsToRemove;
                  
                  return (
                    <motion.div
                      key={itemIndex}
                      className={`token ${isSelectedToRemove ? 'to-remove' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleItemClick(heapIndex, itemIndex + 1);
                      }}
                      whileHover={{ scale: 1.1 }}
                      layout
                    />
                  );
                })}
              </div>
            ))}
          </div>

          <div className="controls">
            <button 
              className="btn btn-primary" 
              // FIX: Explicitly check for null
              disabled={selectedHeap === null || itemsToRemove === 0 || winner}
              onClick={confirmMove}
            >
              Confirm Move
            </button>
          </div>
          
          <GameTree 
            currentValue={currentValue}
            moves={moves}
          />
        </>
      )}
    </div>
  );
};

export default Nim;

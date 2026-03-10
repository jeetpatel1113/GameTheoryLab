import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, History as HistoryIcon, Settings } from 'lucide-react';
import GameHistory from '../../components/game/GameHistory';
import GameTree from '../../components/game/GameTree';
import { useChopGame } from './chopLogic';
import './Chop.css';

const Chop = () => {
  // Config state
  const [config, setConfig] = useState({ width: 6, height: 4 });
  const [isConfiguring, setIsConfiguring] = useState(false);
  
  const { dimensions, playerTurn, winner, history, makeMove, resetGame, analysis } = useChopGame(config.width, config.height);
  const [showHistory, setShowHistory] = useState(false);
  const [hoveredCut, setHoveredCut] = useState(null); // { dim: 'width'|'height', value: number }

  const handleMouseEnter = (r, c) => {
    if (winner) return;
    // Determine intention based on mouse position relative to grid?
    // Hard with discretes.
    // Let's use two distinct interactions: 
    // Click column header to cut width? Click row header to cut height?
    // Or hover the grid itself. 
    // Let's rely on buttons or "handles" along axes for clarity?
    // Or just click a cell (r, c) effectively cuts TO that size?
    // "Chop" usually implies cutting off the rest.
    // If I click (r, c), do I cut width to c+1 and height to r+1? No that's Chomp.
    // Chop helps reduce ONE dimension.
    // So simple controls: Sliders? Or clicking on axes ticks?
  };
  
  // Let's use Axe interactions.
  // Render axes markers. Click to cut TO that size.

  const handleAxisHover = (dim, val) => {
    if (!winner) setHoveredCut({ dim, value: val });
  };

  const handleAxisLeave = () => {
    setHoveredCut(null);
  };

  const handleAxisClick = (dim, val) => {
    makeMove(dim, val);
    setHoveredCut(null);
  };

  // Helper to change config
  const updateConfig = (d, v) => {
      setConfig(prev => ({ ...prev, [d]: Math.max(1, Math.min(10, prev[d] + v)) }));
  };

  const startNewGame = () => {
      setIsConfiguring(false);
      resetGame(); // Needed? logic hook usually resets on mount, but dimensions need update.
      // Actually we need to force re-init logic or pass config to reset.
      // But useChopGame uses config as initial. We can force a key remount or add setDimensions to logic.
      // Ideally we modify useChopGame to accept setDimensions? 
      // For now, simpler: window.location.reload() or just key remount.
      // Better: Reset logic handles it.
  };

  return (
    <div className="chop-container">
      <div className="game-header">
        <h1>Chop (Rectangle)</h1>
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
          <button onClick={() => window.location.reload()} className="reset-btn" title="Reset">
            <RotateCcw size={20} />
          </button>
        </div>
      </div>

      <GameHistory isOpen={showHistory} onClose={() => setShowHistory(false)} history={history} />

      {isConfiguring ? (
          <div className="config-panel">
              <h2>Set Dimensions</h2>
              <div className="config-row">
                  <span>Width: {config.width}</span>
                  <button onClick={() => updateConfig('width', -1)}>-</button>
                  <button onClick={() => updateConfig('width', 1)}>+</button>
              </div>
              <div className="config-row">
                  <span>Height: {config.height}</span>
                  <button onClick={() => updateConfig('height', -1)}>-</button>
                  <button onClick={() => updateConfig('height', 1)}>+</button>
              </div>
              <button className="btn btn-primary" onClick={startNewGame}>Start</button>
          </div>
      ) : (
        <div className="chop-game-area">
            {/* The Axes */}
            <div className="y-axis">
                {Array.from({ length: dimensions.height }).map((_, i) => {
                    const h = i + 1; // 1-based size
                    // If we hover 3, we cut height TO 3. (So we keep 1,2,3).
                    // Actually, cutting "at" 3 usually means "remove 3"?
                    // Prop 1.12: "move to square".
                    // If 5x3. We can move to 3x3.
                    // So we choose a NEW SIZE.
                    // If we hover index 2 (value 3), we are choosing size 3.
                    // The items ABOVE (4, 5...) are removed.
                    // Wait, standard array map is 0..H-1.
                    // Top is index H-1.
                    // We visualize bottom-up?
                    
                    const isHovered = hoveredCut && hoveredCut.dim === 'height' && h === hoveredCut.value;
                    const isWillCut = hoveredCut && hoveredCut.dim === 'height' && h > hoveredCut.value; // Wait, if we click 3, we KEEP 3. 
                    // So we cut things > 3.
                    
                    return (
                        <button 
                            key={h} 
                            className={`axis-btn y-btn ${isHovered ? 'target' : ''}`}
                            onMouseEnter={() => handleAxisHover('height', h)}
                            onMouseLeave={handleAxisLeave}
                            onClick={() => handleAxisClick('height', h)}
                        >
                            {h}
                        </button>
                    );
                }).reverse()}
                <button 
                    className="axis-btn y-btn zero-btn"
                    onClick={() => handleAxisClick('height', 0)}
                    onMouseEnter={() => handleAxisHover('height', 0)}
                    onMouseLeave={handleAxisLeave}
                >0</button>
            </div>

            <div className="grid-container">
                <div 
                    className="chop-grid"
                    style={{ 
                        gridTemplateColumns: `repeat(${dimensions.width}, 1fr)`,
                        gridTemplateRows: `repeat(${dimensions.height}, 1fr)`
                    }}
                >
                    {/* Render visual blocks */}
                    {Array.from({ length: dimensions.height * dimensions.width }).map((_, i) => (
                        <div key={i} className="chop-block" />
                    ))}
                </div>
                
                {/* Visual overlay for cuts? */}
                {hoveredCut && (
                    <div 
                        className={`cut-overlay ${hoveredCut.dim}`}
                        style={
                            hoveredCut.dim === 'width' 
                            ? { left: `${(hoveredCut.value / dimensions.width) * 100}%` }
                            : { top: `${100 - (hoveredCut.value / dimensions.height) * 100}%` } // Bottom-up logic hard
                        }
                    ></div>
                )}
            </div>

            <div className="x-axis">
               <button 
                    className="axis-btn x-btn zero-btn"
                    onClick={() => handleAxisClick('width', 0)}
                    onMouseEnter={() => handleAxisHover('width', 0)}
                    onMouseLeave={handleAxisLeave}
                >0</button>
               {Array.from({ length: dimensions.width }).map((_, i) => {
                   const w = i + 1;
                   const isHovered = hoveredCut && hoveredCut.dim === 'width' && w === hoveredCut.value;
                   return (
                       <button 
                           key={w}
                           className={`axis-btn x-btn ${isHovered ? 'target' : ''}`}
                           onMouseEnter={() => handleAxisHover('width', w)}
                           onMouseLeave={handleAxisLeave}
                           onClick={() => handleAxisClick('width', w)}
                       >
                           {w}
                       </button>
                   );
               })}
            </div>
        </div>
      )}

      <GameTree currentValue={analysis.currentValue} moves={analysis.moves} />
      
      <div className="chop-instructions">
        <p>Current Size: {dimensions.width} x {dimensions.height}</p>
        <p>Click a number on the axis to reduce that dimension to that size.</p>
        <p>You must reduce at least one dimension. <strong>Reduce to 0x0 to win!</strong></p>
      </div>
    </div>
  );
};

export default Chop;

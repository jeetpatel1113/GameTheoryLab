import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, History as HistoryIcon, Settings } from 'lucide-react';
import AnalysisDrawer from '../../components/game/AnalysisDrawer';
import { useHexGame } from './hexLogic';
import './Hex.css';

const Hex = () => {
  const [size, setSize] = useState(7); // Start small for better UX on standard screens, max usually 11
  const [showHistory, setShowHistory] = useState(false);
  const { board, isLTurn, winner, history, makeMove, resetGame } = useHexGame(size);

  const hexSize = 25;
  const hexWidth = Math.sqrt(3) * hexSize;
  const hexHeight = 2 * hexSize;
  
  // Calculate SVG dimensions
  // Offset per row: r * (hexWidth / 2)
  // X = q * hexWidth + r * (hexWidth / 2)
  // Y = r * (hexHeight * 0.75)
  
  const boardPixelWidth = (size * hexWidth) + ((size - 1) * (hexWidth / 2));
  const boardPixelHeight = size * (hexHeight * 0.75) + (hexHeight * 0.25);
  
  const padding = 40;

  // Generate Grid
  const grid = useMemo(() => {
    const cells = [];
    for (let r = 0; r < size; r++) {
      for (let q = 0; q < size; q++) {
        const x = (q * hexWidth) + (r * (hexWidth / 2)) + padding;
        const y = (r * (hexHeight * 0.75)) + padding;
        cells.push({ q, r, x, y });
      }
    }
    return cells;
  }, [size, hexWidth, hexHeight]);

  const handleHexClick = (q, r) => {
    makeMove(q, r);
  };

  const polyPoints = useMemo(() => {
    // Generate hex points relative to center
    const points = [];
    for (let i = 0; i < 6; i++) {
        const angle_deg = 60 * i - 30;
        const angle_rad = Math.PI / 180 * angle_deg;
        points.push(`${hexSize * Math.cos(angle_rad)},${hexSize * Math.sin(angle_rad)}`);
    }
    return points.join(' ');
  }, [hexSize]);

  // Determine game status text
  const status = winner 
    ? `Winner: ${winner === 'L' ? 'L (Blue)' : 'R (Red)'}!` 
    : `Turn: ${isLTurn ? 'L (Blue)' : 'R (Red)'}`;

  const changeSize = (newSize) => {
    setSize(newSize);
    resetGame();
  };

  return (
    <div className="hex-container">
      <div className="game-header">
        <h1>Hex</h1>
        <div className={`status ${winner ? 'winner-text' : ''} status-${isLTurn ? 'l' : 'r'}`}>
          {status}
        </div>
        <div className="controls-row">
          <div className="size-controls">
             <span>Size:</span>
             {[5, 7, 11].map(s => (
               <button 
                 key={s} 
                 onClick={() => changeSize(s)} 
                 className={`size-btn ${size === s ? 'active' : ''}`}
               >
                 {s}x{s}
               </button>
             ))}
          </div>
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

      <div className="hex-board-wrapper">
        <svg 
          width={boardPixelWidth + (padding * 2)} 
          height={boardPixelHeight + (padding * 2)}
          viewBox={`0 0 ${boardPixelWidth + (padding * 2)} ${boardPixelHeight + (padding * 2)}`}
          className="hex-board-svg"
        >
          {/* Borders / Indicators */}
          <defs>
             <linearGradient id="grad-l" x1="0%" y1="0%" x2="100%" y2="0%">
               <stop offset="0%" style={{stopColor: "rgba(100, 108, 255, 0.5)", stopOpacity: 1}} />
               <stop offset="100%" style={{stopColor: "rgba(100, 108, 255, 0)", stopOpacity: 1}} />
             </linearGradient>
             <linearGradient id="grad-r" x1="0%" y1="0%" x2="0%" y2="100%">
               <stop offset="0%" style={{stopColor: "rgba(255, 77, 77, 0.5)", stopOpacity: 1}} />
               <stop offset="100%" style={{stopColor: "rgba(255, 77, 77, 0)", stopOpacity: 1}} />
             </linearGradient>
          </defs>
          
          {/* Background Borders Hints */}
          <path d={`M ${padding/2} ${padding} L ${padding/2 + (size*(hexWidth/2))} ${boardPixelHeight+padding}`} stroke="blue" strokeWidth="5" fill="none" opacity="0.3" markerStart="url(#arrow)" />
          
          {/* Render Hexes */}
          {grid.map(({ q, r, x, y }) => {
            const cellKey = `${q},${r}`;
            const owner = board[cellKey];
            let className = "hex-cell";
            if (owner === 'L') className += " hex-l";
            if (owner === 'R') className += " hex-r";
            if (!owner && !winner) className += " hex-empty";

            return (
              <g key={cellKey} transform={`translate(${x},${y})`}>
                <motion.polygon
                  points={polyPoints}
                  className={className}
                  onClick={() => handleHexClick(q, r)}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  whileHover={!owner && !winner ? { scale: 1.1 } : {}}
                  transition={{ duration: 0.2 }}
                />
                
                {/* Optional coordinates for debugging/learning */}
                {size <= 7 && (
                  <text y="1" className="hex-coords">{q},{r}</text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      
      <div className="game-instructions">
        <p><span className="text-l">Player L (Blue)</span> connects Left ↔ Right</p>
        <p><span className="text-r">Player R (Red)</span> connects Top ↕ Bottom</p>
      </div>
    </div>
  );
};

export default Hex;

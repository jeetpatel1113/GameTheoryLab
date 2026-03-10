import { useState } from 'react';
import { Calculator, Binary, Info } from 'lucide-react';
import './Analyse.css';

const Analyse = () => {
  const [nimInput, setNimInput] = useState('3, 4, 5');
  const [result, setResult] = useState(null);

  const calculateNimSum = () => {
    const piles = nimInput.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
    if (piles.length === 0) return;

    const nimSum = piles.reduce((acc, val) => acc ^ val, 0);
    const isWinnable = nimSum !== 0;

    // Find winning moves: reduce pile `p` to `p'` such that `p' ^ (nimSum ^ p) == 0`?
    // Target NimSum is 0.
    // New State Sum = Current Sum ^ p ^ p'. We want New State Sum = 0.
    // So p ^ p' = Current Sum.
    // p' = p ^ Current Sum.
    // Allowable if p' < p.

    const winningMoves = [];
    if (isWinnable) {
        piles.forEach((p, index) => {
            const targetSize = p ^ nimSum;
            if (targetSize < p) {
                winningMoves.push({
                    pileIndex: index,
                    currentSize: p,
                    targetSize: targetSize,
                    remove: p - targetSize
                });
            }
        });
    }

    setResult({ piles, nimSum, isWinnable, winningMoves });
  };

  return (
    <div className="analyse-container">
      <h1>Game Analyzer</h1>
      <p className="intro-text">
        Analyze impartial games using the Sprague-Grundy Theorem. Calculate the Nim-Sum to determine if a position is Winning (N) or Losing (P).
      </p>

      <div className="analyzer-card">
        <div className="card-header">
          <Calculator size={24} />
          <h2>Nim-Sum Calculator</h2>
        </div>
        
        <div className="input-group">
          <label>Enter Pile Sizes (comma separated):</label>
          <div className="input-row">
            <input 
              type="text" 
              value={nimInput} 
              onChange={(e) => setNimInput(e.target.value)}
              placeholder="e.g. 1, 3, 5, 7" 
            />
            <button className="btn btn-primary" onClick={calculateNimSum}>Analyze</button>
          </div>
        </div>

        {result && (
          <div className="result-area">
            <div className={`status-banner ${result.isWinnable ? 'win' : 'lose'}`}>
                {result.isWinnable ? 'N-Position (First Player Wins)' : 'P-Position (Second Player Wins)'}
            </div>
            
            <div className="stats-grid">
                <div className="stat-box">
                    <span className="label">Nim-Sum</span>
                    <span className="value">{result.nimSum}</span>
                    <span className="binary">Binary: {result.nimSum.toString(2).padStart(4, '0')}</span>
                </div>
            </div>

            {result.isWinnable && (
                <div className="winning-moves">
                    <h3>Winning Moves ({result.winningMoves.length})</h3>
                    <ul>
                        {result.winningMoves.map((m, i) => (
                            <li key={i}>
                                Remove <strong>{m.remove}</strong> from Pile {m.pileIndex + 1} (Start: {m.currentSize} → End: {m.targetSize})
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            
            {!result.isWinnable && (
                <div className="info-box">
                    <Info size={18} />
                    <p>No winning moves available. Any move you make will leave the opponent in a winning position.</p>
                </div>
            )}
          </div>
        )}
      </div>

      <div className="info-section">
          <h3>How it Works</h3>
          <p>The <strong>Nim-Sum</strong> is the binary XOR sum of the pile sizes. If the Nim-Sum is non-zero, there is a move to make it zero. If it is zero, any move will make it non-zero.</p>
          <div className="binary-viz">
              <h4>Binary Alignment</h4>
              {result ? (
                  <div className="binary-stack">
                      {result.piles.map((p, i) => (
                          <div key={i} className="binary-row">
                              <span className="dec">{p}</span>
                              <span className="bin">{p.toString(2).padStart(4, '0')}</span>
                          </div>
                      ))}
                      <div className="binary-row sum-row">
                          <span className="dec">{result.nimSum}</span>
                          <span className="bin">{result.nimSum.toString(2).padStart(4, '0')}</span>
                      </div>
                  </div>
              ) : (
                  <p className="placeholder">Calculate to see binary breakdown.</p>
              )}
          </div>
      </div>
    </div>
  );
};

export default Analyse;

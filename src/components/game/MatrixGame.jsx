import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import './MatrixGame.css';

const MatrixGame = ({ title, description, player1Name = "Rose", player2Name = "Colin", strategies, payoffMatrix, onPlay = () => {} }) => {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [opponentChoice, setOpponentChoice] = useState(null);
  const [result, setResult] = useState(null);

  const handlePlay = (choiceIndex) => {
    // Basic AI string picking a random strategy
    const oppChoice = Math.floor(Math.random() * strategies.length);
    setPlayerChoice(choiceIndex);
    setOpponentChoice(oppChoice);
    setResult(payoffMatrix[choiceIndex][oppChoice]);
    onPlay(choiceIndex, oppChoice);
  };

  const handleReset = () => {
    setPlayerChoice(null);
    setOpponentChoice(null);
    setResult(null);
  };

  return (
    <div className="matrix-game-container">
      <div className="game-header">
         <h1>{title}</h1>
         <p>{description}</p>
         <button onClick={handleReset} className="reset-btn" title="Reset">
           <RotateCcw size={20} />
         </button>
      </div>

      <div className="matrix-board">
        <div className="corner-label matrix-label"></div>
        <div className="colin-label matrix-label">{player2Name} (AI)</div>
        
        <div className="rose-label matrix-label">{player1Name} (You)</div>
        <div className="matrix-grid" style={{
            gridTemplateColumns: `auto repeat(${strategies.length}, 1fr)`,
            gridTemplateRows: `auto repeat(${strategies.length}, 1fr)`
        }}>
           {/* Top Header Row */}
           <div className="matrix-cell header-cell empty"></div>
           {strategies.map((s, i) => (
             <div key={`col-${i}`} className="matrix-cell header-cell col-header">{s}</div>
           ))}

           {/* Data Rows */}
           {strategies.map((rowName, i) => (
             <React.Fragment key={`row-group-${i}`}>
               <div key={`row-${i}`} className="matrix-cell header-cell row-header">{rowName}</div>
               {payoffMatrix[i].map((payoff, j) => {
                 const isSelected = playerChoice === i && opponentChoice === j;
                 const isPlayerRow = playerChoice === i;
                 return (
                   <div 
                     key={`cell-${i}-${j}`} 
                     className={`matrix-cell data-cell ${isSelected ? 'selected-outcome' : ''} ${isPlayerRow && !result ? 'potential-outcome' : ''}`}
                   >
                     <span className="p1-score">{payoff[0]}</span>
                     <span className="score-divider">,</span>
                     <span className="p2-score">{payoff[1]}</span>
                   </div>
                 );
               })}
             </React.Fragment>
           ))}
        </div>
      </div>

      <div className="actions-panel">
         {result ? (
            <div className="result-display">
                <h3>Result</h3>
                <p>You chose <strong>{strategies[playerChoice]}</strong>, AI chose <strong>{strategies[opponentChoice]}</strong></p>
                <div className="payoffs">
                   <div className="payoff-box you-payoff">
                     <span>Your Payoff:</span>
                     <strong>{result[0]}</strong>
                   </div>
                   <div className="payoff-box ai-payoff">
                     <span>AI Payoff:</span>
                     <strong>{result[1]}</strong>
                   </div>
                </div>
            </div>
         ) : (
            <div className="choice-panel">
               <h3>Make your move:</h3>
               <div className="strategy-buttons">
                 {strategies.map((s, idx) => (
                    <button 
                       key={`btn-${idx}`} 
                       className="btn btn-primary"
                       onClick={() => handlePlay(idx)}
                    >
                      {s}
                    </button>
                 ))}
               </div>
            </div>
         )}
      </div>
    </div>
  );
}

export default MatrixGame;

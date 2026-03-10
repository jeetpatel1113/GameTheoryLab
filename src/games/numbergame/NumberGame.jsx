import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import './NumberGame.css';

const NumberGame = () => {
  const [playerInput, setPlayerInput] = useState("");
  const [playerChoice, setPlayerChoice] = useState(null);
  const [aiChoice, setAiChoice] = useState(null);
  const [playerScore, setPlayerScore] = useState(null);
  const [aiScore, setAiScore] = useState(null);
  const [error, setError] = useState("");

  const handlePlay = (e) => {
    e.preventDefault();
    const p1 = parseInt(playerInput, 10);
    
    if (isNaN(p1) || p1 < 0 || p1 > 100) {
      setError("Please select a valid integer between 0 and 100.");
      return;
    }
    setError("");

    // Simple AI that chooses a random number but slightly leans towards Nash depending on strategy later
    // The Nash equilibrium for this game is n1 = n2 = 33.3 (approx 33 or 34).
    // Let's make AI pick 33 often, but sometimes random to keep it interesting.
    let p2 = 33;
    if (Math.random() > 0.6) {
       p2 = Math.floor(Math.random() * 101);
    }

    setPlayerChoice(p1);
    setAiChoice(p2);

    const payoff1 = (100 - p1 - p2) * p1;
    const payoff2 = (100 - p1 - p2) * p2;

    setPlayerScore(payoff1);
    setAiScore(payoff2);
  };

  const reset = () => {
    setPlayerInput("");
    setPlayerChoice(null);
    setAiChoice(null);
    setPlayerScore(null);
    setAiScore(null);
    setError("");
  };

  return (
    <div className="numbergame-container">
       <div className="game-header">
         <h1>A Number Game (Game 2.1)</h1>
         <p>You and the AI secretly select an integer between 0 and 100.
            Your payoff is <strong>(100 - your_choice - ai_choice) * your_choice</strong>.
         </p>
         <button onClick={reset} className="reset-btn" title="Reset">
           <RotateCcw size={20} />
         </button>
       </div>

       <div className="game-area">
          {!playerChoice && (
             <form className="input-form" onSubmit={handlePlay}>
                <label>
                   Enter your secret number (0-100):
                   <br/>
                   <input 
                      type="number" 
                      min="0" max="100" 
                      value={playerInput} 
                      onChange={(e) => setPlayerInput(e.target.value)}
                      className="number-input"
                   />
                </label>
                {error && <p className="error-text">{error}</p>}
                <button type="submit" className="btn btn-primary submit-btn">Reveal Choices</button>
             </form>
          )}

          {playerChoice !== null && (
             <div className="results-area">
                <div className="choices">
                   <div className="choice-box">
                      <h4>You Chose</h4>
                      <div className="big-number">{playerChoice}</div>
                   </div>
                   <div className="choice-box ai-choice-box">
                      <h4>AI Chose</h4>
                      <div className="big-number">{aiChoice}</div>
                   </div>
                </div>

                <div className="math-breakdown">
                  <p>Multiplier: 100 - {playerChoice} - {aiChoice} = <strong>{100 - playerChoice - aiChoice}</strong></p>
                </div>

                <div className="payoffs">
                   <div className="payoff-box you-payoff">
                      <span>Your Payoff</span>
                      <strong>{playerScore}</strong>
                   </div>
                   <div className="payoff-box ai-payoff">
                      <span>AI Payoff</span>
                      <strong>{aiScore}</strong>
                   </div>
                </div>
             </div>
          )}
       </div>
    </div>
  );
};

export default NumberGame;

import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import './Morra.css';

const Morra = () => {
  const [playerFingers, setPlayerFingers] = useState(null);
  const [playerGuess, setPlayerGuess] = useState(null);
  
  const [aiFingers, setAiFingers] = useState(null);
  const [aiGuess, setAiGuess] = useState(null);
  
  const [playerScore, setPlayerScore] = useState(0);
  const [aiScore, setAiScore] = useState(0);
  const [roundResult, setRoundResult] = useState(null);

  const handlePlay = (e) => {
    e.preventDefault();
    if (!playerFingers || !playerGuess) return;

    // AI logic: randomize fingers (1 or 2) and guess (2, 3, or 4)
    const fingersAI = Math.random() > 0.5 ? 1 : 2;
    // The sum is bound to be either 2, 3, or 4 since both players play 1 or 2
    const possibleGuesses = [2, 3, 4];
    const guessAI = possibleGuesses[Math.floor(Math.random() * possibleGuesses.length)];

    setAiFingers(fingersAI);
    setAiGuess(guessAI);

    const totalFingers = parseInt(playerFingers) + fingersAI;
    
    let pPoints = 0;
    let aPoints = 0;

    const playerGuessedRight = parseInt(playerGuess) === totalFingers;
    const aiGuessedRight = guessAI === totalFingers;

    if (playerGuessedRight && !aiGuessedRight) {
       pPoints = totalFingers;
       setPlayerScore(prev => prev + pPoints);
       setRoundResult(`You guessed the total (${totalFingers}) correctly! You win ${pPoints} points.`);
    } else if (!playerGuessedRight && aiGuessedRight) {
       aPoints = totalFingers;
       setAiScore(prev => prev + aPoints);
       setRoundResult(`AI guessed the total (${totalFingers}) correctly! AI wins ${aPoints} points.`);
    } else if (playerGuessedRight && aiGuessedRight) {
       setRoundResult(`Both guessed the total (${totalFingers}) correctly! Tie round, no points.`);
    } else {
       setRoundResult(`Neither guessed the total (${totalFingers}) correctly! No points awarded.`);
    }
  };

  const nextRound = () => {
     setPlayerFingers(null);
     setPlayerGuess(null);
     setAiFingers(null);
     setAiGuess(null);
     setRoundResult(null);
  };

  return (
    <div className="morra-container">
      <div className="game-header">
         <h1>Two Hand Morra</h1>
         <p>Hold up 1 or 2 fingers, and simultaneously guess the total number of fingers shown by both players (2, 3, or 4). <br/> If one player guesses correctly, they win points equal to the total shown.</p>
         <button onClick={() => { nextRound(); setPlayerScore(0); setAiScore(0); }} className="reset-btn" title="Reset Match">
           <RotateCcw size={20} />
         </button>
      </div>

      <div className="scoreboard">
         <div className="score-box">
             <span>Your Score</span>
             <h2>{playerScore}</h2>
         </div>
         <div className="score-box ai-score-box">
             <span>AI Score</span>
             <h2>{aiScore}</h2>
         </div>
      </div>

      <div className="game-area">
          {!roundResult ? (
             <form className="morra-form" onSubmit={handlePlay}>
                <div className="input-group">
                   <label>Fingers to show:</label>
                   <div className="toggle-group">
                      <button 
                         type="button" 
                         className={`toggle-btn ${playerFingers === 1 ? 'active' : ''}`}
                         onClick={() => setPlayerFingers(1)}
                      >1</button>
                      <button 
                         type="button" 
                         className={`toggle-btn ${playerFingers === 2 ? 'active' : ''}`}
                         onClick={() => setPlayerFingers(2)}
                      >2</button>
                   </div>
                </div>

                <div className="input-group">
                   <label>Guess the Total:</label>
                   <div className="toggle-group">
                      <button 
                         type="button" 
                         className={`toggle-btn ${playerGuess === 2 ? 'active' : ''}`}
                         onClick={() => setPlayerGuess(2)}
                      >2</button>
                      <button 
                         type="button" 
                         className={`toggle-btn ${playerGuess === 3 ? 'active' : ''}`}
                         onClick={() => setPlayerGuess(3)}
                      >3</button>
                      <button 
                         type="button" 
                         className={`toggle-btn ${playerGuess === 4 ? 'active' : ''}`}
                         onClick={() => setPlayerGuess(4)}
                      >4</button>
                   </div>
                </div>

                <button 
                   type="submit" 
                   className="btn btn-primary submit-btn"
                   disabled={!playerFingers || !playerGuess}
                >
                   Lock In Move
                </button>
             </form>
          ) : (
             <div className="results-area">
                 <div className="hands-display">
                     <div className="hand-box you-hand">
                        <h4>You</h4>
                        <p>Showed: <strong>{playerFingers}</strong></p>
                        <p>Guessed: <strong>{playerGuess}</strong></p>
                     </div>
                     <div className="hand-box ai-hand">
                        <h4>AI</h4>
                        <p>Showed: <strong>{aiFingers}</strong></p>
                        <p>Guessed: <strong>{aiGuess}</strong></p>
                     </div>
                 </div>
                 
                 <div className="result-banner">
                    <h3>{roundResult}</h3>
                 </div>

                 <button onClick={nextRound} className="btn btn-secondary next-round-btn">
                     Play Next Round
                 </button>
             </div>
          )}
      </div>
    </div>
  );
};

export default Morra;

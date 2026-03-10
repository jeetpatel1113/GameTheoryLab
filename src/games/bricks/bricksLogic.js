import { useState } from 'react';

// Pick Up Bricks (Subtraction Game {1, 2})
// Rules: Start with N bricks. Take 1 or 2. Last player to take wins.
// Analysis: Win iff n % 3 != 0.

export const useBricksGame = (initialCount = 10) => {
  const [brickCount, setBrickCount] = useState(initialCount);
  const [playerTurn, setPlayerTurn] = useState(1);
  const [winner, setWinner] = useState(null);
  const [history, setHistory] = useState([]);

  const makeMove = (count) => { // count: 1 or 2
    if (winner || count < 1 || count > 2 || count > brickCount) return;

    const newCount = brickCount - count;
    setBrickCount(newCount);

    // Record History
    const currentPlayer = playerTurn === 1 ? 'L' : 'R';
    setHistory([...history, {
      player: currentPlayer,
      description: `Took ${count} brick${count > 1 ? 's' : ''}`,
      moveNotation: `-${count}`
    }]);

    if (newCount === 0) {
      setWinner(playerTurn);
    } else {
      setPlayerTurn(playerTurn === 1 ? 2 : 1);
    }
  };

  const resetGame = () => {
    setBrickCount(initialCount);
    setPlayerTurn(1);
    setWinner(null);
    setHistory([]);
  };

  // Analysis
  // Value: "+-" if n % 3 != 0. "-+" if n % 3 == 0.
  const currentValue = (brickCount % 3 !== 0) ? '+-' : '-+';
  const moves = [];
  
  if (brickCount >= 1) {
      const nextVal1 = ((brickCount - 1) % 3 !== 0) ? '+-' : '-+'; // Next state value for opponent
      // Wait, Value notation is for CURRENT player looking at resulting state? No.
      // We list moves and THEIR resulting state value (from next player perspective?)
      // Consistent with GameTree: List Next State value.
      // If we move to a state with value '-+' (Opponent Wins), then we lose.
      // If we move to a state with value '+-' (Opponent Wins), then we lose?
      // Wait. The notation '+-' means Left Wins. 
      // If it is L's turn, we want to move to a state where Next Player (R) Loses.
      // Next Player (R) Loses means value is NOT '-+'? It means value is '+-'.
      // So if L moves to a state that is '+-', then L wins.
      
      // Let's stick to standard:
      // Value of a state is Win/Loss.
      // 00 = Draw
      // +- = L has winning strategy
      // -+ = R has winning strategy
      
      // We are at state `brickCount`. 
      // If we move -1 -> `brickCount - 1`.
      // Resulting Value: ((brickCount - 1) % 3 != 0) => Next Player (let's say R) starts from winnable state?
      // If (n-1)%3 != 0, then R can win. So state is -+.
      // If (n-1)%3 == 0, then R loses. So state is +-.
      
      // Simplify: winning move is one that leaves a multiple of 3.
      
      // For Move 1:
      const rem1 = brickCount - 1;
      // Who wins from rem1? if rem1 % 3 != 0, Next Player wins.
      // If turn is L, next is R. If R wins, value is -+.
      // If R loses, value is +-.
      let val1 = '00';
      if (playerTurn === 1) {
          // L Moving. Next is R.
          // If R wins from rem1, value is -+. If R loses, value is +-.
          val1 = (rem1 % 3 !== 0) ? '-+' : '+-';
      } else {
          // R Moving. Next is L.
          // If L wins from rem1, value is +-. If L loses, value is -+.
          val1 = (rem1 % 3 !== 0) ? '+-' : '-+';
      }
      
      moves.push({
          move: 'Take 1',
          description: `Leaves ${rem1}`,
          value: val1,
          isWinningMove: rem1 % 3 === 0
      });
  }
  
  if (brickCount >= 2) {
      const rem2 = brickCount - 2;
      let val2 = '00';
      if (playerTurn === 1) {
          val2 = (rem2 % 3 !== 0) ? '-+' : '+-';
      } else {
          val2 = (rem2 % 3 !== 0) ? '+-' : '-+';
      }
      
      moves.push({
          move: 'Take 2',
          description: `Leaves ${rem2}`,
          value: val2,
          isWinningMove: rem2 % 3 === 0
      });
  }

  return {
    brickCount,
    playerTurn,
    winner,
    history,
    makeMove,
    resetGame,
    analysis: { currentValue, moves }
  };
};

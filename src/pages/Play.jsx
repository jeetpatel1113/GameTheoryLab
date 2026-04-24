import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import GamePreview from '../components/game/GamePreview';
import './Play.css';

const combinatorialGames = [
  { id: 'bricks', name: 'Pick up Bricks', desc: 'A variation of Nim concepts.', locked: false, longDesc: 'There is a pile of bricks. Players take turns removing 1, 2, or 3 bricks from the pile. The player who takes the last brick wins. Think ahead to leave your opponent with a multiple of 4!' },
  { id: 'chop', name: 'Chop', desc: 'Divide and conquer strategies.', locked: false, longDesc: 'A game played on a rectangular grid. Players take turns choosing a square and "chopping" off all squares above and to its right. The player forced to take the bottom-left square loses.' },
  { id: 'chomp', name: 'Chomp', desc: 'Eat the chocolate, avoid the poison.', locked: false, longDesc: 'Similar to Chop! You have a chocolate bar. Players take turns eating a square and all squares above and to its right. The bottom-left square is poisoned! Force your opponent to eat the poison to win.' },
  { id: 'tictactoe', name: 'Tic Tac Toe', desc: 'The classic game of X and O.', locked: false, longDesc: 'The classic game. Players take turns placing X\'s and O\'s on a 3x3 grid. Get three of your marks in a horizontal, vertical, or diagonal row to win.' },
  { id: 'hex', name: 'Hex', desc: 'Connect two sides of a hexagonal grid.', locked: false, longDesc: 'Players take turns coloring hexagons on a grid. One player tries to connect top and bottom, the other tries to connect left and right. The game cannot end in a draw!' },
  { id: 'cutcake', name: 'Cut Cake', desc: 'Spatial division game.', locked: false, longDesc: 'A combinatorial game of spatial division. Players take turns cutting a rectangular cake into smaller pieces. One player makes vertical cuts, the other horizontal. The last player who can make a valid cut wins.' },
  { id: 'domineering', name: 'Domineering', desc: 'Place dominoes on a grid.', locked: false, longDesc: 'Players take turns placing 2x1 dominoes on a grid. One player places them vertically, the other horizontally. Dominoes cannot overlap. The last player able to make a move wins.' },
  { id: 'nim', name: 'Nim', desc: 'Strategic removal of objects from heaps.', locked: false, longDesc: 'There are multiple heaps of objects. Players take turns removing any number of objects from a single heap. The player to take the last object wins. Mathematical strategy based on XOR sums!' },
  { id: 'checkers', name: 'Checkers', desc: 'Classic strategy board game.', locked: false, longDesc: 'A classic strategy board game played on an 8x8 grid. Players move diagonally forward and can capture opponent pieces by jumping over them. Reach the other side to be "kinged".' },
];

const classicGames = [
  { id: 'prisoner', name: 'Prisoner\'s Dilemma', desc: 'Cooperate or defect? The classic dilemma.', locked: false, longDesc: 'Two criminals are interrogated separately. If both stay silent, they get 1 year. If one betrays and the other stays silent, the betrayer goes free and the other gets 3 years. If both betray, both get 2 years. What will you do?' },
  { id: 'coordination', name: 'Coordination Game', desc: 'Match choices for a mutual reward.', locked: false, longDesc: 'Two players choose an action. They receive a higher payoff if they make the same choice than if they make different choices. It\'s all about anticipating what the other will do.' },
  { id: 'dating', name: 'Dating Dilemma', desc: 'Coordinate plans with conflicting preferences.', locked: false, longDesc: 'Also known as Battle of the Sexes. Two people want to go on a date, but prefer different activities (e.g., Opera vs. Football). They would rather be together than apart, but prefer their own activity. How do they choose?' },
  { id: 'volunteer', name: 'Volunteering Dilemma', desc: 'Who will step up to do the dishes?', locked: false, longDesc: 'Someone needs to do a task that benefits everyone (like doing the dishes). If anyone volunteers, everyone benefits, but the volunteer pays a small cost. If no one volunteers, everyone suffers a large cost.' },
  { id: 'staghunt', name: 'Stag Hunt', desc: 'Trust and cooperation in the wild.', locked: false, longDesc: 'Two hunters can choose to hunt a stag or a hare. Hunting a stag requires cooperation and yields a high reward. Hunting a hare can be done alone for a small reward. Trust is key.' },
  { id: 'rps', name: 'Rock Paper Scissors', desc: 'The timeless mixed-strategy challenge.', locked: false, longDesc: 'Rock crushes scissors, scissors cuts paper, paper covers rock. A zero-sum game where the optimal strategy is to randomize your choices equally to avoid being predictable.' },
  { id: 'numbergame', name: 'A Number Game', desc: 'Game 2.1: Pick secretly 0-100.', locked: false, longDesc: 'Guess 2/3 of the average. Everyone secretly picks a number from 0 to 100. The winner is the person whose number is closest to 2/3 of the average of all numbers chosen. Think multiple levels deep!' },
  { id: 'morra', name: 'Two Hand Morra', desc: 'Guess the total fingers shown.', locked: false, longDesc: 'Players simultaneously reveal 1 or 2 fingers while shouting their guess for the total number of fingers shown by both players. If one guesses correctly, they win. A fast-paced game of predicting behavior.' }
];

const GameModal = ({ game, onClose }) => {
  if (!game) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h2>{game.name}</h2>
        <p className="modal-desc">{game.longDesc}</p>
        {!game.locked && (
          <Link to={`/play/${game.id}`} className="play-now-btn">Play Now</Link>
        )}
      </div>
    </div>
  );
};

const GameGrid = ({ games, categoryName, desc, onShowInfo }) => (
  <div className="game-category">
    <h2>{categoryName}</h2>
    <p className="category-desc">{desc}</p>
    <div className="games-grid">
      {games.map(game => (
        <div key={game.id} className={`game-card ${game.locked ? 'locked' : ''}`}>
          <Link 
            to={game.locked ? '#' : `/play/${game.id}`} 
            className="game-card-link"
          >
            <div className={`card-content ${game.id}-bg default-bg`}>
              <h3>{game.name}</h3>
              <p>{game.desc}</p>
              {game.locked && <span className="lock-badge">Coming Soon</span>}
            </div>
            <div className="card-hover-overlay">
               <GamePreview gameId={game.id} />
            </div>
          </Link>
          <button 
            className="info-btn"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onShowInfo(game);
            }}
          >
            How to Play
          </button>
        </div>
      ))}
    </div>
  </div>
);

const Play = () => {
  const [selectedGame, setSelectedGame] = useState(null);

  return (
    <div className="play-container">
      <h1>Game Arcade</h1>
      <p className="intro">Challenge yourself with interactive game theory models.</p>
      
      <GameGrid 
        categoryName="Classic Game Theory" 
        desc="Decision matrices, dilemmas, and mixed strategies."
        games={classicGames} 
        onShowInfo={setSelectedGame}
      />
      
      <GameGrid 
        categoryName="Combinatorial Games" 
        desc="Turn-based, perfect information games with win/loss states."
        games={combinatorialGames} 
        onShowInfo={setSelectedGame}
      />

      <GameModal game={selectedGame} onClose={() => setSelectedGame(null)} />
    </div>
  );
};

export default Play;

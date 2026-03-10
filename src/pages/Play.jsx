import { Link } from 'react-router-dom';
import GamePreview from '../components/game/GamePreview';
import './Play.css';

const combinatorialGames = [
  { id: 'bricks', name: 'Pick up Bricks', desc: 'A variation of Nim concepts.', locked: false },
  { id: 'chop', name: 'Chop', desc: 'Divide and conquer strategies.', locked: false },
  { id: 'chomp', name: 'Chomp', desc: 'Eat the chocolate, avoid the poison.', locked: false },
  { id: 'tictactoe', name: 'Tic Tac Toe', desc: 'The classic game of X and O.', locked: false },
  { id: 'hex', name: 'Hex', desc: 'Connect two sides of a hexagonal grid.', locked: false },
  { id: 'cutcake', name: 'Cut Cake', desc: 'Spatial division game.', locked: false },
  { id: 'domineering', name: 'Domineering', desc: 'Place dominoes on a grid.', locked: false },
  { id: 'nim', name: 'Nim', desc: 'Strategic removal of objects from heaps.', locked: false },
  { id: 'checkers', name: 'Checkers', desc: 'Classic strategy board game.', locked: false },
];

const classicGames = [
  { id: 'prisoner', name: 'Prisoner\'s Dilemma', desc: 'Cooperate or defect? The classic dilemma.', locked: false },
  { id: 'coordination', name: 'Coordination Game', desc: 'Match choices for a mutual reward.', locked: false },
  { id: 'dating', name: 'Dating Dilemma', desc: 'Coordinate plans with conflicting preferences.', locked: false },
  { id: 'volunteer', name: 'Volunteering Dilemma', desc: 'Who will step up to do the dishes?', locked: false },
  { id: 'staghunt', name: 'Stag Hunt', desc: 'Trust and cooperation in the wild.', locked: false },
  { id: 'rps', name: 'Rock Paper Scissors', desc: 'The timeless mixed-strategy challenge.', locked: false },
  { id: 'numbergame', name: 'A Number Game', desc: 'Game 2.1: Pick secretly 0-100.', locked: false },
  { id: 'morra', name: 'Two Hand Morra', desc: 'Guess the total fingers shown.', locked: false }
];

const GameGrid = ({ games, categoryName, desc }) => (
  <div className="game-category">
    <h2>{categoryName}</h2>
    <p className="category-desc">{desc}</p>
    <div className="games-grid">
      {games.map(game => (
        <Link 
          key={game.id} 
          to={game.locked ? '#' : `/play/${game.id}`} 
          className={`game-card ${game.locked ? 'locked' : ''}`}
        >
          <div className={`card-content ${game.id}-bg default-bg`}>
            <h3>{game.name}</h3>
            <p>{game.desc}</p>
            {game.locked && <span className="lock-badge">Coming Soon</span>}
          </div>
          <div className="card-hover-overlay">
            {/* Some new games might not have previews yet, handle gracefully if needed */}
             <GamePreview gameId={game.id} />
          </div>
        </Link>
      ))}
    </div>
  </div>
);

const Play = () => {
  return (
    <div className="play-container">
      <h1>Game Arcade</h1>
      <p className="intro">Challenge yourself with interactive game theory models.</p>
      
      <GameGrid 
        categoryName="Classic Game Theory" 
        desc="Decision matrices, dilemmas, and mixed strategies."
        games={classicGames} 
      />
      
      <GameGrid 
        categoryName="Combinatorial Games" 
        desc="Turn-based, perfect information games with win/loss states."
        games={combinatorialGames} 
      />

    </div>
  );
};

export default Play;

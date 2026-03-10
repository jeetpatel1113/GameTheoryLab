import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, TreeDeciduous, Hash, Trophy, Sword } from 'lucide-react';
import LearnGameTree from '../components/learn/LearnGameTree';
import './Learn.css';

// Topic Components (Placeholders for now, will implement next)
const IntroContent = () => (
  <div className="topic-content">
    <h2>Introduction to Combinatorial Games</h2>
    <p>Combinatorial Game Theory (CGT) studies sequential games with perfect information. Unlike Chess or Poker, these games often have a mathematical structure that allows us to solve them completely.</p>
    
    <h3>Key Characteristics</h3>
    <ul>
      <li><strong>Two Players:</strong> usually named Left (L) and Right (R).</li>
      <li><strong>Perfect Information:</strong> No hidden cards or fog of war.</li>
      <li><strong>No Chance:</strong> No dice rolls. Pure strategy.</li>
      <li><strong>Finite Play:</strong> The game must end (no infinite loops).</li>
      <li><strong>Ending Condition:</strong> In <em>Normal Play</em>, the last player to move wins. (If you can't move, you lose).</li>
    </ul>

    <div className="example-box">
      <h4>Impartial vs Partizan</h4>
      <p><strong>Impartial Games:</strong> The available moves depend only on the position, not on whose turn it is. (Example: Nim, Chop).</p>
      <p><strong>Partizan Games:</strong> The available moves depend on which player is moving. (Example: Chess, Domineering, Cut Cake).</p>
    </div>
  </div>
);

const PositionsContent = () => (
  <div className="topic-content">
    <h2>Classifying Positions</h2>
    <p>Every position in a finite impartial game can be classified into one of two outcome classes:</p>
    
    <div className="class-card n-pos">
      <h3>N-Position (Next)</h3>
      <p>The <strong>Next</strong> player to move has a winning strategy.</p>
      <p>This means there is at least one move to a P-Position.</p>
    </div>

    <div className="class-card p-pos">
      <h3>P-Position (Previous)</h3>
      <p>The <strong>Previous</strong> player (the one who just moved) has the win.</p>
      <p>The current player (Next) has NO winning strategy (they will lose if the opponent plays optimally).</p>
      <p>All moves from a P-Position lead to N-Positions.</p>
    </div>

    <h3>Partizan Games (L, R)</h3>
    <p>In Partizan games, we also have:</p>
    <ul>
        <li><strong>L-Position:</strong> Left can win regardless of whose turn it is.</li>
        <li><strong>R-Position:</strong> Right can win regardless of whose turn it is.</li>
    </ul>
  </div>
);

const GameTreesContent = () => (
  <div className="topic-content">
    <h2>Game Trees</h2>
    <p>A Game Tree maps every possible state of the game. Zermelo's Theorem states that in any finite deterministic perfect information game played by two players, one player has a winning strategy (or it's a draw, if draws are allowed).</p>
    <LearnGameTree />
    <p style={{marginTop: '1rem'}}>
        In the example above (Pick Up Bricks, Start 3), the Root is a <strong>P-Position</strong>. Regardless of whether you take 1 or 2 bricks, the opponent (Next) lands in an N-Position (1 or 2 left), which they can convert to 0 (P-Position) to win.
    </p>
  </div>
);

const TheoremsContent = () => (
  <div className="topic-content">
    <h2>Main Theorems</h2>
    <h3>Zermelo's Theorem</h3>
    <p>Guarantees that optimal play exists.</p>
    
    <h3>Strategy Stealing Argument</h3>
    <p>Used in games like Hex and Chomp to prove the First Player wins without finding the strategy.</p>
    <div className="proof-box">
        <p><strong>Proof Sketch (Hex):</strong> Assume Second Player has a winning strategy. First Player makes a random move. Then First Player "steals" the Second Player's strategy...</p>
    </div>
  </div>
);

const LogicContent = () => (
  <div className="topic-content">
    <h2>Combinatorial Logic</h2>
    <p>Usually involves <strong>Nim-Sums</strong> (XOR addition) for impartial games (Sprague-Grundy Theorem).</p>
    <p>Any impartial game is equivalent to a Nim pile of a certain size.</p>
  </div>
);

const EquilibriumContent = () => (
  <div className="topic-content">
    <h2>Nash Equilibrium</h2>
    <p>In Classical Game Theory (games with simultaneous moves and hidden information), a <strong>Nash Equilibrium</strong> is a set of strategies—one for each player—such that no player has an incentive to change their strategy given what the other players are doing.</p>
    
    <h3>Pure vs Mixed Strategies</h3>
    <div className="example-box">
      <p><strong>Pure Strategy:</strong> A player chooses one specific action deterministically. (e.g., Always choosing 'Defect' in the Prisoner's Dilemma).</p>
      <p><strong>Mixed Strategy:</strong> A player randomly chooses between actions based on a probability distribution. (e.g., Throwing Rock 33%, Paper 33%, Scissors 33%).</p>
    </div>

    <h3>Nash's Theorem</h3>
    <p>John Nash proved that every finite game has at least one Nash Equilibrium, though it might require players to use mixed (randomized) strategies. Once established, if all players are at a Nash Equilibrium, no one can unilaterally improve their payoff by deviating.</p>
  </div>
);

const topics = [
  { id: 'intro', title: 'Introduction', icon: BookOpen, content: IntroContent },
  { id: 'positions', title: 'N & P Positions', icon: Hash, content: PositionsContent },
  { id: 'trees', title: 'Game Trees', icon: TreeDeciduous, content: GameTreesContent },
  { id: 'theorems', title: 'Major Theorems', icon: Trophy, content: TheoremsContent },
  { id: 'logic', title: 'Logic & Nim-Sums', icon: Sword, content: LogicContent },
  { id: 'equilibrium', title: 'Nash Equilibrium', icon: BookOpen, content: EquilibriumContent }
];

const Learn = () => {
  const [activeTopic, setActiveTopic] = useState(topics[0]);

  return (
    <div className="learn-container">
      <div className="learn-sidebar">
        <h2>Learn</h2>
        <nav>
          {topics.map(topic => (
            <button
              key={topic.id}
              className={`topic-btn ${activeTopic.id === topic.id ? 'active' : ''}`}
              onClick={() => setActiveTopic(topic)}
            >
              <topic.icon size={18} />
              <span>{topic.title}</span>
            </button>
          ))}
        </nav>
      </div>
      
      <main className="learn-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTopic.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <activeTopic.content />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Learn;

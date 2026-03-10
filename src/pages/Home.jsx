import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <section className="hero">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Master the Art of <span className="highlight">Game Theory</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Explore combinatorial games, understand winning strategies, and challenge yourself.
        </motion.p>
        <div className="cta-group">
          <Link to="/play" className="btn btn-primary">Start Playing</Link>
          <Link to="/learn" className="btn btn-secondary">Start Learning</Link>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>Interactive Games</h3>
          <p>Play classics like Nim, Hex, and Tic Tac Toe against smart AI or friends.</p>
        </div>
        <div className="feature-card">
          <h3>Deep Analysis</h3>
          <p>Analyze game trees and discover P-positions and N-positions.</p>
        </div>
        <div className="feature-card">
          <h3>Visual Learning</h3>
          <p>Visualize concepts with interactive diagrams and step-by-step guides.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;

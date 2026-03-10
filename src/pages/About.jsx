import './About.css';

const About = () => {
  return (
    <div className="about-container">
      <div className="profile-section">
        {/* Placeholder for user image if they add it later */}
        <div className="profile-image-placeholder">
          <span>JP</span>
        </div>
        <h1>Jeet Manishkumar Patel</h1>
        <p className="subtitle">Developer & Game Theory Enthusiast</p>
        
        <div className="social-links">
          <a href="https://www.linkedin.com/in/jmp1113/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            LinkedIn Profile
          </a>
        </div>
      </div>

      <div className="content-section">
        <div className="info-card">
          <h2>About Me</h2>
          <p>
            Hello! I'm Jeet, a passionate developer with a deep interest in algorithms and combinatorial game theory.
            My journey into this fascinating field began while exploring the mathematical foundations of strategy games.
            I realized that games like Nim and Hex aren't just for fun—they are playgrounds for understanding mathematical proofs, 
            impartial game states, and optimal decision-making.
          </p>
        </div>

        <div className="info-card">
          <h2>About This Lab</h2>
          <p>
            I created this Game Theory Lab to serve as an interactive playground for students and enthusiasts.
            Instead of just reading about <strong>P-positions</strong> and <strong>N-positions</strong>, 
            here you can visualize them, play against optimal strategies, and explore the game trees yourself.
            This project aims to bridge the gap between abstract theory and playable implementation.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;

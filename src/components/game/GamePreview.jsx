import { Lock, Users, Heart, Hand, Target, Scissors, Hash, Gamepad2 } from 'lucide-react';
import './GamePreview.css';

const GamePreview = ({ gameId }) => {
  const renderPreview = () => {
    switch (gameId) {
      case 'bricks':
        return (
          <svg viewBox="0 0 100 100" className="preview-svg bricks-preview">
            <rect x="20" y="70" width="20" height="10" className="brick b1" fill="#d32f2f" />
            <rect x="45" y="70" width="20" height="10" className="brick b2" fill="#d32f2f" />
            <rect x="70" y="70" width="20" height="10" className="brick b3" fill="#d32f2f" />
            <rect x="32" y="58" width="20" height="10" className="brick b4" fill="#d32f2f" />
            <rect x="58" y="58" width="20" height="10" className="brick b5" fill="#d32f2f" />
            <rect x="45" y="46" width="20" height="10" className="brick b6" fill="#d32f2f" />
          </svg>
        );
      case 'chop':
        return (
          <svg viewBox="0 0 100 100" className="preview-svg chop-preview">
            <rect x="25" y="25" width="50" height="50" fill="#22c55e" rx="4" className="chop-rect" />
            <line x1="20" y1="20" x2="20" y2="80" stroke="#555" strokeWidth="2" />
            <line x1="20" y1="80" x2="80" y2="80" stroke="#555" strokeWidth="2" />
          </svg>
        );
      case 'chomp':
        return (
          <svg viewBox="0 0 100 100" className="preview-svg chomp-preview">
            <rect x="20" y="20" width="60" height="60" fill="#5d4037" rx="4" />
            <circle cx="28" cy="72" r="3" fill="red" className="poison-dot" /> {/* Poison Bottom-Left */}
            <path d="M 50 20 L 80 20 L 80 50 L 50 50 Z" fill="#222" opacity="0.5" className="bite-piece" />
          </svg>
        );
      case 'tictactoe':
        return (
          <svg viewBox="0 0 100 100" className="preview-svg ttt-preview">
            <line x1="40" y1="20" x2="40" y2="80" stroke="#fff" strokeWidth="2" />
            <line x1="60" y1="20" x2="60" y2="80" stroke="#fff" strokeWidth="2" />
            <line x1="20" y1="40" x2="80" y2="40" stroke="#fff" strokeWidth="2" />
            <line x1="20" y1="60" x2="80" y2="60" stroke="#fff" strokeWidth="2" />
            <path d="M 25 25 L 35 35 M 35 25 L 25 35" stroke="#4ade80" strokeWidth="3" className="ttt-x" />
            <circle cx="70" cy="70" r="6" stroke="#f87171" strokeWidth="3" fill="none" className="ttt-o" />
          </svg>
        );
      case 'hex':
        return (
          <svg viewBox="0 0 100 100" className="preview-svg hex-preview">
            <polygon points="50,20 75,35 75,65 50,80 25,65 25,35" fill="none" stroke="#444" strokeWidth="2" />
            <circle cx="50" cy="50" r="15" fill="#4ade80" className="hex-cell" />
            <path d="M 25 35 L 50 50 L 75 35" stroke="#4ade80" strokeWidth="2" fill="none" className="hex-path" />
          </svg>
        );
      case 'cutcake':
        return (
          <svg viewBox="0 0 100 100" className="preview-svg cutcake-preview">
            <rect x="25" y="25" width="50" height="50" fill="#fde047" rx="4" />
            <line x1="50" y1="25" x2="50" y2="75" stroke="#646cff" strokeWidth="2" strokeDasharray="4 4" className="cut-line" />
          </svg>
        );
      case 'domineering':
        return (
          <svg viewBox="0 0 100 100" className="preview-svg domineering-preview">
            <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#444" strokeWidth="1"/>
                </pattern>
            </defs>
            <rect x="20" y="20" width="60" height="60" fill="url(#grid)" />
            <rect x="22" y="22" width="16" height="36" fill="#646cff" rx="2" className="dom-v" />
            <rect x="42" y="42" width="36" height="16" fill="#f87171" rx="2" className="dom-h" />
          </svg>
        );
      case 'nim':
        return (
          <svg viewBox="0 0 100 100" className="preview-svg nim-preview">
            <circle cx="50" cy="30" r="5" fill="#fde047" className="nim-token t1" />
            <circle cx="40" cy="50" r="5" fill="#fde047" className="nim-token t2" />
            <circle cx="60" cy="50" r="5" fill="#fde047" className="nim-token t3" />
            <circle cx="30" cy="70" r="5" fill="#fde047" className="nim-token t4" />
            <circle cx="50" cy="70" r="5" fill="#fde047" className="nim-token t5" />
            <circle cx="70" cy="70" r="5" fill="#fde047" className="nim-token t6" />
          </svg>
        );
      case 'checkers':
        return (
          <svg viewBox="0 0 100 100" className="preview-svg checkers-preview">
            <rect x="20" y="20" width="60" height="60" fill="#eee" />
            <rect x="20" y="20" width="20" height="20" fill="#333" />
            <rect x="60" y="20" width="20" height="20" fill="#333" />
            <rect x="40" y="40" width="20" height="20" fill="#333" />
            <circle cx="50" cy="50" r="8" fill="#d32f2f" className="checker-piece" />
          </svg>
        );
      case 'prisoner':
        return <Lock size={64} className="play-icon" color="#94a3b8" />;
      case 'coordination':
        return <Users size={64} className="play-icon" color="#fbbf24" />;
      case 'dating':
        return <Heart size={64} className="play-icon" color="#f43f5e" />;
      case 'volunteer':
        return <Hand size={64} className="play-icon" color="#38bdf8" />;
      case 'staghunt':
        return <Target size={64} className="play-icon" color="#10b981" />;
      case 'rps':
        return <Scissors size={64} className="play-icon" color="#fca5a5" />;
      case 'numbergame':
        return <Hash size={64} className="play-icon" color="#c084fc" />;
      case 'morra':
        return <Gamepad2 size={64} className="play-icon" color="#fb923c" />;
      default:
        return null;
    }
  };

  return <div className="game-preview">{renderPreview()}</div>;
};

export default GamePreview;

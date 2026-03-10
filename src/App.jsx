import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Learn from './pages/Learn';
import Play from './pages/Play';
import About from './pages/About';

// Combinatorial Games
import TicTacToe from './games/tictactoe/TicTacToe';
import Nim from './games/nim/Nim';
import Hex from './games/hex/Hex';
import Chop from './games/chop/Chop';
import Chomp from './games/chomp/Chomp';
import Bricks from './games/bricks/Bricks';
import CutCake from './games/cutcake/CutCake';
import Domineering from './games/domineering/Domineering';
import Checkers from './games/checkers/Checkers';

// Classic Games
import PrisonerDilemma from './games/dilemmas/PrisonerDilemma';
import CoordinationGame from './games/dilemmas/CoordinationGame';
import DatingDilemma from './games/dilemmas/DatingDilemma';
import VolunteeringDilemma from './games/dilemmas/VolunteeringDilemma';
import StagHunt from './games/dilemmas/StagHunt';
import RockPaperScissors from './games/dilemmas/RockPaperScissors';
import NumberGame from './games/numbergame/NumberGame';
import Morra from './games/morra/Morra';

import Analyse from './pages/Analyse';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="learn" element={<Learn />} />
        <Route path="play" element={<Play />} />
        
        {/* Combinatorial Games */}
        <Route path="play/tictactoe" element={<TicTacToe />} />
        <Route path="play/nim" element={<Nim />} />
        <Route path="play/hex" element={<Hex />} />
        <Route path="play/chop" element={<Chop />} />
        <Route path="play/chomp" element={<Chomp />} />
        <Route path="play/bricks" element={<Bricks />} />
        <Route path="play/cutcake" element={<CutCake />} />
        <Route path="play/domineering" element={<Domineering />} />
        <Route path="play/checkers" element={<Checkers />} />

        {/* Classic Games */}
        <Route path="play/prisoner" element={<PrisonerDilemma />} />
        <Route path="play/coordination" element={<CoordinationGame />} />
        <Route path="play/dating" element={<DatingDilemma />} />
        <Route path="play/volunteer" element={<VolunteeringDilemma />} />
        <Route path="play/staghunt" element={<StagHunt />} />
        <Route path="play/rps" element={<RockPaperScissors />} />
        <Route path="play/numbergame" element={<NumberGame />} />
        <Route path="play/morra" element={<Morra />} />

        <Route path="analyse" element={<Analyse />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<div>404 Not Found</div>} />
      </Route>
    </Routes>
  );
}

export default App;

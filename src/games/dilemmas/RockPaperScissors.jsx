import MatrixGame from '../../components/game/MatrixGame';

const RockPaperScissors = () => {
  const payoffs = [
    [[0, 0], [-1, 1], [1, -1]],
    [[1, -1], [0, 0], [-1, 1]],
    [[-1, 1], [1, -1], [0, 0]]
  ];

  return (
    <MatrixGame 
       title="Rock Paper Scissors"
       description="The classic zero-sum game of mixed strategies. Rock crushes Scissors, Scissors cuts Paper, Paper covers Rock. A win is +1, loss is -1, and tie is 0."
       strategies={["Rock", "Paper", "Scissors"]}
       payoffMatrix={payoffs}
    />
  );
};

export default RockPaperScissors;

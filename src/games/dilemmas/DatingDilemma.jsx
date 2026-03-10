import MatrixGame from '../../components/game/MatrixGame';

const DatingDilemma = () => {
  const payoffs = [
    [[2, 1], [0, 0]],
    [[0, 0], [1, 2]]
  ];

  return (
    <MatrixGame 
       title="Dating Dilemma"
       description="You want to go to the Ball Game, but your partner wants to see a Film. Your phone battery dies before you can decide! You must choose independently. If you both go to the same place, you get to spend time together (positive payoff), but you prefer your choice over theirs."
       strategies={["Ball Game", "Film"]}
       payoffMatrix={payoffs}
    />
  );
};

export default DatingDilemma;

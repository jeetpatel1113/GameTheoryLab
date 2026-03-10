import MatrixGame from '../../components/game/MatrixGame';

const CoordinationGame = () => {
  const payoffs = [
    [[1, 1], [0, 0]],
    [[0, 0], [1, 1]]
  ];

  return (
    <MatrixGame 
       title="Coordination Game"
       description="You and your partner are separated. You each guess X or Y. If your guesses match, you both win $1. If they don't match, you both get nothing. The challenge is coordinating without communication."
       strategies={["Option X", "Option Y"]}
       payoffMatrix={payoffs}
    />
  );
};

export default CoordinationGame;

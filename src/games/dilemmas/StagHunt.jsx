import MatrixGame from '../../components/game/MatrixGame';

const StagHunt = () => {
  const payoffs = [
    [[3, 3], [0, 2]],
    [[2, 0], [1, 1]]
  ];

  return (
    <MatrixGame 
       title="Stag Hunt"
       description="You are hunting in the wild. You can cooperate to hunt a Stag (big payoff, requires both hunters), or defect to hunt a Rabbit alone (small guaranteed payoff). If you hunt Stag and your partner hunts Rabbit, you get nothing."
       strategies={["Stag", "Rabbit"]}
       payoffMatrix={payoffs}
    />
  );
};

export default StagHunt;

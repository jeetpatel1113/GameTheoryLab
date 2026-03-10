import MatrixGame from '../../components/game/MatrixGame';

const PrisonerDilemma = () => {
  const payoffs = [
    [[-1, -1], [-10, 0]],
    [[0, -10], [-5, -5]]
  ];

  return (
    <MatrixGame 
       title="Prisoner's Dilemma"
       description="You and your accomplice have been caught. The police offer both of you a deal. If you both stay silent (Cooperate), you get 1 year. If you rat the other out (Defect) while they stay silent, you go free and they get 10 years. If you both rat each other out, you both get 5 years. Payoffs represent years in prison (negative is worse)."
       strategies={["Cooperate", "Defect"]}
       payoffMatrix={payoffs}
    />
  );
};

export default PrisonerDilemma;

import MatrixGame from '../../components/game/MatrixGame';

const VolunteeringDilemma = () => {
  const payoffs = [
    [[-10, -10], [0, -2]],
    [[-2, 0], [-1, -1]]
  ];

  return (
    <MatrixGame 
       title="Volunteering Dilemma"
       description="You and your partner disagree on who should do the dishes. You can volunteer to do them, or stay silent hoping the other does it. If neither volunteers, dishes pile up and you both suffer heavily (-10). If someone volunteers, they suffer (-2) while the other enjoys a clean kitchen (0)."
       strategies={["Silent", "Volunteer"]}
       payoffMatrix={payoffs}
    />
  );
};

export default VolunteeringDilemma;

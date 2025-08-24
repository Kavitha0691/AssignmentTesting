import { ScoreBoardProps } from "@/utils/types";

const ScoreBoard = ({ score }: ScoreBoardProps) => {
  return <h2 data-testid="score" className="text-xl font-bold">Score: {score}</h2>;
};

export default ScoreBoard;

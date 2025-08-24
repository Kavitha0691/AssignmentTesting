import { TimerProps } from "@/utils/types";

const Timer = ({ timeLeft }: TimerProps) => {
  return <h2 data-testid="timer" className="text-xl font-bold">Time: {timeLeft}s</h2>;
};

export default Timer;

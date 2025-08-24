import { ControlPanelProps } from "@/utils/types";

const ControlPanel = ({ start, reset }: ControlPanelProps) => {
  return (
    <div data-testid="controlpanel" className="flex justify-center gap-16 mt-12">
      <button
        onClick={start}
        data-testid="start-btn"
        className="w-32 p-1 bg-green-400 rounded-xl text-black border  border-b-black"
      >
        Start
      </button>
      <button
        onClick={reset}
        data-testid="reset-btn"
        className="w-32 p-1 bg-red-400 rounded-xl text-black border border-b-black"
      >
        Reset
      </button>
    </div>
  );
};

export default ControlPanel;

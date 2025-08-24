import { MoleProps } from "@/utils/types";

const Mole = ({ onClick }: MoleProps) => {
  return (
    <button
      data-testid="mole"
      onClick={onClick}
      className="w-16 h-16 bg-brown-500 rounded-full"
    />
  );
};

export default Mole;

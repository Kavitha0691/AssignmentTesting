import { useEffect, useState } from 'react';
import { GameBoardProps, HoleTypeProps } from '@/utils/types';
import { GameToyImages } from '@/data/Game';

const GameBoard = ({ gameRunning, incrementScore }: GameBoardProps) => {
  const [holesState, setHolesState] = useState<HoleTypeProps[]>(
    Array(9).fill({ value: null }) 
  );

  useEffect(() => {
    if (!gameRunning) {
      // Reset holes when game stops
      setHolesState(Array(9).fill({ value: null }));
      return;
    }

    const interval = setInterval(() => {
      // Pick 3 unique random indexes to show images
      const indexes = Array.from({ length: 9 }, (_, i) => i);
      const shuffled = indexes.sort(() => 0.5 - Math.random());
      const activeIndexes = shuffled.slice(0, 3); // only 3 active

      const newHoles: HoleTypeProps[] = holesState.map((_, idx) => {
        if (activeIndexes.includes(idx)) {
          return { value: GameToyImages[Math.floor(Math.random() * GameToyImages.length)] };
        }
        return { value: null };
      });

      setHolesState(newHoles);
    }, 1000);

    return () => clearInterval(interval);
  }, [gameRunning]);

  const handleClick = (idx: number) => {
    if (!holesState[idx].value) return; // only active holes count

    incrementScore();

    //  change the clicked hole to a new random image
    const newHoles = [...holesState];
    newHoles[idx] = { value: GameToyImages[Math.floor(Math.random() * GameToyImages.length)] };
    setHolesState(newHoles);
  };

  return (
    <div data-testid="gameboard" className="max-w-xl grid grid-cols-3 gap-8 my-6 ml-0 lg:ml-100 md:ml-40">
      {holesState.map((hole, idx) => (
        <div
          key={idx}
          data-testid="hole"
          className={`w-20 h-20 rounded-4xl flex items-center justify-center cursor-pointer bg-gray-300`}
          onClick={() => handleClick(idx)}
        >
          {hole.value && (
            <img
              src={hole.value}
              alt="mole"
              data-testid="mole"
              className="w-full h-full object-cover rounded-4xl"
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default GameBoard;

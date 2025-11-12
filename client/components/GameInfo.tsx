'use client';

interface GameInfoProps {
  round: number;
  turn: number;
  chips: number;
}

export default function GameInfo({ round, turn, chips }: GameInfoProps) {
  return (
    <div className="flex gap-6 items-center">
      <div className="text-center">
        <div className="text-sm text-gray-400">Round</div>
        <div className="text-2xl font-bold">{round}/5</div>
      </div>
      <div className="text-center">
        <div className="text-sm text-gray-400">Turn</div>
        <div className="text-2xl font-bold">{turn}/3</div>
      </div>
      <div className="text-center">
        <div className="text-sm text-gray-400">Chips</div>
        <div className="text-2xl font-bold text-yellow-400">{chips}</div>
      </div>
    </div>
  );
}


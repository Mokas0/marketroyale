'use client';

interface Player {
  id: string;
  username: string;
  chips: number;
  jokers: Array<{ id: string; name: string; rarity: string }>;
}

interface OpponentInfoProps {
  player: Player;
}

export default function OpponentInfo({ player }: OpponentInfoProps) {
  return (
    <div className="bg-gray-800 rounded-lg p-4 mb-4">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold">{player.username}</h3>
          <p className="text-yellow-400">Chips: {player.chips}</p>
        </div>
        <div className="text-sm text-gray-400">
          Jokers: {player.jokers.length}
        </div>
      </div>
    </div>
  );
}


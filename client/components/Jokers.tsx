'use client';

interface Joker {
  id: string;
  name: string;
  description: string;
  rarity: string;
  icon: string;
}

interface JokersProps {
  jokers: Joker[];
}

const rarityColors: Record<string, string> = {
  common: 'bg-gray-200 border-gray-400',
  rare: 'bg-blue-100 border-blue-400',
  epic: 'bg-purple-100 border-purple-400',
  legendary: 'bg-orange-100 border-orange-400',
  mythic: 'bg-red-100 border-red-400',
};

const rarityTextColors: Record<string, string> = {
  common: 'text-gray-700',
  rare: 'text-blue-700',
  epic: 'text-purple-700',
  legendary: 'text-orange-700',
  mythic: 'text-red-700',
};

export default function Jokers({ jokers }: JokersProps) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold mb-4">Your Jokers</h2>
      <div className="flex flex-wrap gap-4">
        {jokers.map((joker) => (
          <div
            key={joker.id}
            className={`
              relative w-24 h-32 rounded-lg shadow-lg p-2
              flex flex-col items-center justify-center
              border-2 ${rarityColors[joker.rarity] || 'bg-gray-200'}
            `}
            title={joker.description}
          >
            <div className="text-3xl mb-1">{joker.icon}</div>
            <div className={`text-xs font-bold text-center ${rarityTextColors[joker.rarity] || 'text-gray-700'}`}>
              {joker.name}
            </div>
            <div className="absolute bottom-1 text-xs opacity-60 capitalize">
              {joker.rarity}
            </div>
          </div>
        ))}
        {jokers.length === 0 && (
          <p className="text-gray-400">No jokers</p>
        )}
      </div>
    </div>
  );
}


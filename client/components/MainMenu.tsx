'use client';

import { useGameStore } from '@/store/gameStore';
import { useSocket } from '@/hooks/useSocket';

interface MainMenuProps {
  onStartGame: () => void;
  onOpenShop: () => void;
}

export default function MainMenu({ onStartGame, onOpenShop }: MainMenuProps) {
  const { status, isConnected } = useGameStore();
  const socket = useSocket();

  const handleFindMatch = () => {
    if (socket && isConnected) {
      socket.emit('matchmaking:join');
      onStartGame();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <div className="text-center mb-12">
        <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
          MarketRoyale
        </h1>
        <p className="text-xl text-gray-400">Balatro-styled PvP Deckbuilder</p>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-md">
        <button
          onClick={handleFindMatch}
          disabled={!isConnected || status === 'matchmaking'}
          className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-xl font-bold hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
        >
          {status === 'matchmaking' ? 'Searching for match...' : 'Find Match'}
        </button>

        <button
          onClick={onOpenShop}
          className="px-8 py-4 bg-gradient-to-r from-green-600 to-teal-600 rounded-lg text-xl font-bold hover:from-green-700 hover:to-teal-700 transition-all transform hover:scale-105"
        >
          Shop / Bazaar
        </button>

        <div className="mt-8 text-center">
          <p className={`text-sm ${isConnected ? 'text-green-400' : 'text-red-400'}`}>
            {isConnected ? '● Connected' : '○ Disconnected'}
          </p>
        </div>
      </div>
    </div>
  );
}


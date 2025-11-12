'use client';

import { useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';
import { useSocket } from '@/hooks/useSocket';
import Hand from './Hand';
import Jokers from './Jokers';
import GameInfo from './GameInfo';
import OpponentInfo from './OpponentInfo';

interface GameBoardProps {
  onBackToMenu: () => void;
}

export default function GameBoard({ onBackToMenu }: GameBoardProps) {
  const { status, hand, jokers, chips, isMyTurn, selectedCards, round, turn, players } = useGameStore();
  const socket = useSocket();

  const handlePlayHand = () => {
    if (socket && selectedCards.length > 0 && isMyTurn) {
      socket.emit('game:playHand', { selectedCards });
    }
  };

  const handleDrawCard = () => {
    if (socket && isMyTurn) {
      socket.emit('game:action', { type: 'draw', count: 1 });
    }
  };

  const handleDiscard = () => {
    if (socket && selectedCards.length > 0 && isMyTurn) {
      socket.emit('game:action', { type: 'discard', cardIds: selectedCards });
      useGameStore.getState().clearSelection();
    }
  };

  if (status === 'matchmaking') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-2xl">Searching for opponent...</p>
        </div>
      </div>
    );
  }

  if (status !== 'playing') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <button
          onClick={onBackToMenu}
          className="px-6 py-3 bg-gray-700 rounded-lg hover:bg-gray-600"
        >
          Back to Menu
        </button>
      </div>
    );
  }

  const opponent = players.find((p, idx) => idx !== 0) || players[1];

  return (
    <div className="min-h-screen p-4 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <button
            onClick={onBackToMenu}
            className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600"
          >
            ← Menu
          </button>
          <GameInfo round={round} turn={turn} chips={chips} />
        </div>

        {/* Opponent Info */}
        {opponent && <OpponentInfo player={opponent} />}

        {/* Jokers */}
        <Jokers jokers={jokers} />

        {/* Hand */}
        <div className="mt-8">
          <Hand cards={hand} />
        </div>

        {/* Actions */}
        <div className="mt-8 flex gap-4 justify-center">
          <button
            onClick={handleDrawCard}
            disabled={!isMyTurn}
            className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Draw Card
          </button>
          <button
            onClick={handleDiscard}
            disabled={!isMyTurn || selectedCards.length === 0}
            className="px-6 py-3 bg-red-600 rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Discard ({selectedCards.length})
          </button>
          <button
            onClick={handlePlayHand}
            disabled={!isMyTurn || selectedCards.length === 0}
            className="px-6 py-3 bg-green-600 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed font-bold"
          >
            Play Hand ({selectedCards.length} cards)
          </button>
        </div>

        {/* Turn Indicator */}
        <div className="mt-4 text-center">
          {isMyTurn ? (
            <p className="text-green-400 text-xl font-bold">Your Turn!</p>
          ) : (
            <p className="text-gray-400 text-xl">Waiting for opponent...</p>
          )}
        </div>
      </div>
    </div>
  );
}


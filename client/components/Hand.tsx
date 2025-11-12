'use client';

import { useGameStore } from '@/store/gameStore';
import Card from './Card';

interface HandProps {
  cards: Array<{
    id: string;
    suit: string;
    rank: string;
    value: number;
    displayValue: string;
  }>;
}

export default function Hand({ cards }: HandProps) {
  const { selectedCards, selectCard } = useGameStore();

  return (
    <div className="flex flex-wrap gap-4 justify-center">
      {cards.map((card) => (
        <Card
          key={card.id}
          card={card}
          isSelected={selectedCards.includes(card.id)}
          onClick={() => selectCard(card.id)}
        />
      ))}
      {cards.length === 0 && (
        <p className="text-gray-400 text-center w-full">No cards in hand</p>
      )}
    </div>
  );
}


'use client';

import { motion } from 'framer-motion';

interface CardProps {
  card: {
    id: string;
    suit: string;
    rank: string;
    value: number;
    displayValue: string;
  };
  isSelected: boolean;
  onClick: () => void;
}

const suitSymbols: Record<string, string> = {
  hearts: '♥',
  diamonds: '♦',
  clubs: '♣',
  spades: '♠',
};

const suitColors: Record<string, string> = {
  hearts: 'text-red-600',
  diamonds: 'text-red-600',
  clubs: 'text-black',
  spades: 'text-black',
};

export default function Card({ card, isSelected, onClick }: CardProps) {
  const isRed = card.suit === 'hearts' || card.suit === 'diamonds';
  const suitSymbol = suitSymbols[card.suit] || '?';
  const suitColor = suitColors[card.suit] || 'text-gray-600';

  return (
    <motion.div
      whileHover={{ scale: 1.1, y: -10 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        relative w-20 h-28 rounded-lg shadow-lg cursor-pointer transition-all duration-200
        flex flex-col items-center justify-center p-2
        bg-white border-2
        ${isSelected ? 'border-yellow-400 ring-4 ring-yellow-300' : 'border-gray-300'}
        ${isRed ? 'text-red-600' : 'text-black'}
      `}
    >
      <div className="absolute top-1 left-2 text-lg font-bold">
        {card.displayValue}
      </div>
      <div className={`text-4xl ${suitColor}`}>
        {suitSymbol}
      </div>
      <div className="absolute bottom-1 right-2 text-lg font-bold rotate-180">
        {card.displayValue}
      </div>
    </motion.div>
  );
}


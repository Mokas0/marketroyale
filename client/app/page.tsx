'use client';

import { useState, useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';
import { useSocket } from '@/hooks/useSocket';
import MainMenu from '@/components/MainMenu';
import GameBoard from '@/components/GameBoard';
import Shop from '@/components/Shop';

export default function Home() {
  const [currentView, setCurrentView] = useState<'menu' | 'game' | 'shop'>('menu');
  const { status, isConnected } = useGameStore();
  const socket = useSocket();

  useEffect(() => {
    if (socket && !socket.connected) {
      socket.connect();
    }

    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, [socket]);

  useEffect(() => {
    if (status === 'playing') {
      setCurrentView('game');
    }
  }, [status]);

  const handleViewChange = (view: 'menu' | 'game' | 'shop') => {
    setCurrentView(view);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {currentView === 'menu' && (
        <MainMenu onStartGame={() => handleViewChange('game')} onOpenShop={() => handleViewChange('shop')} />
      )}
      {currentView === 'game' && (
        <GameBoard onBackToMenu={() => handleViewChange('menu')} />
      )}
      {currentView === 'shop' && (
        <Shop onBackToMenu={() => handleViewChange('menu')} />
      )}
    </main>
  );
}


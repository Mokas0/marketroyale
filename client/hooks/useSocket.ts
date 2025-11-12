import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { useGameStore } from '@/store/gameStore';

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001';

export function useSocket() {
  const socketRef = useRef<Socket | null>(null);
  const { setGameState, setConnected } = useGameStore();

  useEffect(() => {
    if (!socketRef.current) {
      socketRef.current = io(SOCKET_URL, {
        autoConnect: false,
      });

      const socket = socketRef.current;

      socket.on('connect', () => {
        console.log('Connected to server');
        setConnected(true);
        
        // Register player with a temporary ID
        const playerId = `player_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        socket.emit('player:register', {
          playerId,
          username: `Player_${Math.random().toString(36).substr(2, 5)}`
        });
      });

      socket.on('disconnect', () => {
        console.log('Disconnected from server');
        setConnected(false);
      });

      socket.on('matchmaking:status', (data) => {
        if (data.status === 'searching') {
          setGameState({ status: 'matchmaking' });
        } else if (data.status === 'cancelled') {
          setGameState({ status: 'idle' });
        }
      });

      socket.on('matchmaking:matched', () => {
        console.log('Match found!');
      });

      socket.on('game:started', (data) => {
        console.log('Game started:', data);
        setGameState({ status: 'playing', gameId: data.gameId });
      });

      socket.on('game:state', (state) => {
        setGameState(state);
      });

      socket.on('game:handPlayed', (data) => {
        console.log('Hand played:', data);
      });

      socket.on('game:playerDisconnected', (data) => {
        console.log('Player disconnected:', data);
      });
    }

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, [setGameState, setConnected]);

  return socketRef.current;
}


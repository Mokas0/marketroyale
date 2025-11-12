import { create } from 'zustand';

interface Card {
  id: string;
  suit: string;
  rank: string;
  value: number;
  displayValue: string;
}

interface Joker {
  id: string;
  name: string;
  description: string;
  rarity: string;
  icon: string;
}

interface Player {
  id: string;
  username: string;
  chips: number;
  jokers: Joker[];
}

interface GameState {
  gameId: string | null;
  status: 'idle' | 'matchmaking' | 'playing' | 'finished';
  round: number;
  maxRounds: number;
  turn: number;
  maxTurnsPerRound: number;
  currentPlayerIndex: number;
  hand: Card[];
  deck: number;
  jokers: Joker[];
  chips: number;
  isMyTurn: boolean;
  selectedCards: string[];
  players: Player[];
  isConnected: boolean;
}

interface GameStore extends GameState {
  setGameState: (state: Partial<GameState>) => void;
  selectCard: (cardId: string) => void;
  deselectCard: (cardId: string) => void;
  clearSelection: () => void;
  setConnected: (connected: boolean) => void;
  reset: () => void;
}

const initialState: GameState = {
  gameId: null,
  status: 'idle',
  round: 1,
  maxRounds: 5,
  turn: 1,
  maxTurnsPerRound: 3,
  currentPlayerIndex: 0,
  hand: [],
  deck: 0,
  jokers: [],
  chips: 0,
  isMyTurn: false,
  selectedCards: [],
  players: [],
  isConnected: false,
};

export const useGameStore = create<GameStore>((set) => ({
  ...initialState,
  
  setGameState: (newState) => set((state) => ({ ...state, ...newState })),
  
  selectCard: (cardId) => set((state) => {
    if (state.selectedCards.includes(cardId)) {
      return { selectedCards: state.selectedCards.filter(id => id !== cardId) };
    }
    if (state.selectedCards.length < 5) {
      return { selectedCards: [...state.selectedCards, cardId] };
    }
    return state;
  }),
  
  deselectCard: (cardId) => set((state) => ({
    selectedCards: state.selectedCards.filter(id => id !== cardId)
  })),
  
  clearSelection: () => set({ selectedCards: [] }),
  
  setConnected: (connected) => set({ isConnected: connected }),
  
  reset: () => set(initialState),
}));


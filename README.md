# MarketRoyale - Balatro-styled PvP Deckbuilder

A real-time multiplayer poker deckbuilder game inspired by Balatro, where players battle to earn the most chips by playing poker hands enhanced with powerful jokers.

## Features

- 🎴 **Poker Hand System**: Play standard poker hands (Pair, Flush, Straight, etc.) to score chips
- 🃏 **25 Unique Jokers**: 5 jokers per rarity tier (Common, Rare, Epic, Legendary, Mythic) with increasing power
- ⚡ **Real-time Multiplayer**: Live PvP matches using WebSockets
- 🛒 **Player-to-Player Shop**: Buy and sell jokers with other players in the bazaar
- 🎮 **Interactive Cards**: Click to select cards and play hands
- 📊 **Turn-based Gameplay**: Strategic rounds with multiple turns

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Node.js, Express, Socket.io
- **State Management**: Zustand

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Local Development

1. Install all dependencies:
```bash
npm run install:all
```

2. Start the development servers:
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:3001`
- Frontend client on `http://localhost:3000`

### Deploy to Production

**Quick Deploy (Recommended):**
See [QUICK_DEPLOY.md](./QUICK_DEPLOY.md) for a step-by-step guide to deploy in ~10 minutes using Vercel + Railway.

**Full Deployment Guide:**
See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment options including VPS setup.

### Manual Setup

If you prefer to set up separately:

**Backend:**
```bash
cd server
npm install
npm run dev
```

**Frontend:**
```bash
cd client
npm install
npm run dev
```

## Game Rules

1. **Objective**: Earn the most chips by the end of 5 rounds
2. **Turns**: Each round has 3 turns per player
3. **Hands**: Select 1-5 cards to form poker hands
4. **Scoring**: Base score from hand type + card values, multiplied by joker effects
5. **Jokers**: Each joker provides unique multipliers or bonuses

## Joker Rarities

- **Common** (5 jokers): Basic multipliers and small bonuses
- **Rare** (5 jokers): Stronger multipliers and conditional bonuses
- **Epic** (5 jokers): Powerful multipliers and hand-specific bonuses
- **Legendary** (5 jokers): Very strong multipliers and combo effects
- **Mythic** (5 jokers): Game-breaking multipliers and ultimate power

## Project Structure

```
MarketRoyale/
├── client/                 # Next.js frontend
│   ├── app/               # Next.js app directory
│   ├── components/        # React components
│   ├── hooks/             # Custom React hooks
│   └── store/             # Zustand state management
├── server/                # Express backend
│   ├── game/              # Game logic
│   ├── services/          # Matchmaking, Shop services
│   └── data/              # Joker data
└── package.json           # Root package.json
```

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/shop/listings` - Get all shop listings
- `POST /api/shop/list` - Create a new listing
- `POST /api/shop/purchase` - Purchase a listing

## WebSocket Events

### Client → Server
- `player:register` - Register player
- `matchmaking:join` - Join matchmaking queue
- `matchmaking:cancel` - Cancel matchmaking
- `game:action` - Game action (draw, discard, etc.)
- `game:selectCards` - Select cards
- `game:playHand` - Play a hand

### Server → Client
- `matchmaking:status` - Matchmaking status update
- `matchmaking:matched` - Match found
- `game:started` - Game started
- `game:state` - Game state update
- `game:handPlayed` - Hand was played
- `game:playerDisconnected` - Player disconnected

## Development

The game is built with a modular architecture:
- **Game Manager**: Handles game instances and player connections
- **Game Logic**: Poker hand evaluation, scoring, turn management
- **Joker System**: Joker effects and multipliers
- **Matchmaking**: Queue-based player matching
- **Shop Service**: Player-to-player trading

## Future Enhancements

- Persistent player accounts and progression
- More jokers and card types
- Tournament mode
- Deck customization
- Achievements and leaderboards
- Enhanced animations and effects

## License

MIT


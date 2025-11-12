# Quick Start Guide

## Installation

1. **Install all dependencies:**
   ```bash
   npm run install:all
   ```

   Or manually:
   ```bash
   npm install
   cd server && npm install
   cd ../client && npm install
   ```

2. **Start the development servers:**
   ```bash
   npm run dev
   ```

   This starts both the backend (port 3001) and frontend (port 3000) simultaneously.

## First Game

1. Open `http://localhost:3000` in your browser
2. Click "Find Match" to join the matchmaking queue
3. Open another browser tab/window and do the same to match with yourself
4. Once matched, you'll see your hand and jokers
5. Click cards to select them (up to 5)
6. Click "Play Hand" to score chips
7. Take turns drawing, discarding, and playing hands
8. Win by having the most chips after 5 rounds!

## Gameplay Tips

- **Select 1-5 cards** to form poker hands
- **Better hands = more chips**: Royal Flush > Straight Flush > Four of a Kind > Full House > Flush > Straight > Three of a Kind > Two Pair > Pair
- **Jokers multiply your score** - use them strategically!
- **Draw cards** to get better hands
- **Discard unwanted cards** to cycle through your deck

## Shop/Bazaar

1. Click "Shop / Bazaar" from the main menu
2. View listings from other players
3. Purchase jokers with chips
4. (Coming soon: List your own jokers for sale)

## Troubleshooting

- **Connection issues**: Make sure the backend server is running on port 3001
- **No matches found**: Open a second browser window to test matchmaking
- **Cards not appearing**: Check browser console for errors

## Development

- Backend logs: Check the terminal running `npm run dev:server`
- Frontend logs: Check browser console (F12)
- WebSocket events: Monitor in browser DevTools > Network > WS


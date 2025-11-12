import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { GameManager } from './game/GameManager.js';
import { MatchmakingService } from './services/MatchmakingService.js';
import { ShopService } from './services/ShopService.js';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:3000",
  credentials: true
}));
app.use(express.json());

const gameManager = new GameManager(io);
const matchmakingService = new MatchmakingService(gameManager);
const shopService = new ShopService();

// REST API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/shop/listings', (req, res) => {
  const listings = shopService.getListings();
  res.json(listings);
});

app.post('/api/shop/list', (req, res) => {
  const { playerId, jokerId, price } = req.body;
  const listing = shopService.createListing(playerId, jokerId, price);
  res.json(listing);
});

app.post('/api/shop/purchase', (req, res) => {
  const { listingId, buyerId } = req.body;
  const result = shopService.purchaseListing(listingId, buyerId);
  if (result.success) {
    res.json(result);
  } else {
    res.status(400).json(result);
  }
});

// WebSocket connection handling
io.on('connection', (socket) => {
  console.log('Player connected:', socket.id);

  socket.on('player:register', (data) => {
    socket.playerId = data.playerId;
    socket.username = data.username;
    gameManager.registerPlayer(socket.id, data);
  });

  socket.on('matchmaking:join', () => {
    matchmakingService.addToQueue(socket);
  });

  socket.on('matchmaking:cancel', () => {
    matchmakingService.removeFromQueue(socket);
  });

  socket.on('game:action', (data) => {
    gameManager.handleGameAction(socket.id, data);
  });

  socket.on('game:selectCards', (data) => {
    gameManager.handleCardSelection(socket.id, data);
  });

  socket.on('game:playHand', (data) => {
    gameManager.handlePlayHand(socket.id, data);
  });

  socket.on('disconnect', () => {
    console.log('Player disconnected:', socket.id);
    matchmakingService.removeFromQueue(socket);
    gameManager.handleDisconnect(socket.id);
  });
});

const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


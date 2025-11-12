import { Game } from './Game.js';
import { Player } from './Player.js';

export class GameManager {
  constructor(io) {
    this.io = io;
    this.games = new Map();
    this.players = new Map();
  }

  registerPlayer(socketId, data) {
    this.players.set(socketId, {
      id: data.playerId,
      username: data.username,
      socketId: socketId
    });
  }

  createGame(player1Socket, player2Socket) {
    const gameId = `game_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const player1 = this.players.get(player1Socket.id);
    const player2 = this.players.get(player2Socket.id);

    const game = new Game(gameId, player1, player2);
    this.games.set(gameId, game);

    // Join socket rooms
    player1Socket.join(gameId);
    player2Socket.join(gameId);

    // Initialize game for both players
    game.initialize();

    // Send game state to both players
    this.io.to(gameId).emit('game:started', {
      gameId,
      players: [
        { id: player1.id, username: player1.username },
        { id: player2.id, username: player2.username }
      ]
    });

    this.sendGameState(gameId);

    return game;
  }

  sendGameState(gameId) {
    const game = this.games.get(gameId);
    if (!game) return;

    const gameState = game.getState();
    
    // Send personalized state to each player
    game.players.forEach((player, index) => {
      const playerState = {
        ...gameState,
        hand: player.hand,
        deck: player.deck.length,
        jokers: player.jokers,
        chips: player.chips,
        isMyTurn: game.currentPlayerIndex === index
      };
      
      this.io.to(player.socketId).emit('game:state', playerState);
    });
  }

  handleGameAction(socketId, action) {
    const player = this.players.get(socketId);
    if (!player) return;

    const game = this.findGameByPlayer(socketId);
    if (!game) return;

    const playerIndex = game.players.findIndex(p => p.socketId === socketId);
    if (playerIndex === -1) return;

    switch (action.type) {
      case 'draw':
        game.drawCards(playerIndex, action.count || 1);
        break;
      case 'discard':
        game.discardCards(playerIndex, action.cardIds);
        break;
      case 'endTurn':
        game.endTurn(playerIndex);
        break;
    }

    this.sendGameState(game.gameId);
  }

  handleCardSelection(socketId, data) {
    const game = this.findGameByPlayer(socketId);
    if (!game) return;

    const playerIndex = game.players.findIndex(p => p.socketId === socketId);
    if (playerIndex === -1) return;

    game.selectCards(playerIndex, data.cardIds);
    this.sendGameState(game.gameId);
  }

  handlePlayHand(socketId, data) {
    const game = this.findGameByPlayer(socketId);
    if (!game) return;

    const playerIndex = game.players.findIndex(p => p.socketId === socketId);
    if (playerIndex === -1) return;

    const result = game.playHand(playerIndex, data.selectedCards);
    if (result.success) {
      this.io.to(game.gameId).emit('game:handPlayed', {
        playerIndex,
        handType: result.handType,
        score: result.score,
        chips: result.chips
      });
    }

    this.sendGameState(game.gameId);
  }

  handleDisconnect(socketId) {
    const game = this.findGameByPlayer(socketId);
    if (game) {
      // Handle player disconnect - could forfeit or pause game
      this.io.to(game.gameId).emit('game:playerDisconnected', { socketId });
    }
    this.players.delete(socketId);
  }

  findGameByPlayer(socketId) {
    for (const game of this.games.values()) {
      if (game.players.some(p => p.socketId === socketId)) {
        return game;
      }
    }
    return null;
  }
}


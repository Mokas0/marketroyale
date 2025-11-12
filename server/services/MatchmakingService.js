export class MatchmakingService {
  constructor(gameManager) {
    this.gameManager = gameManager;
    this.queue = [];
  }

  addToQueue(socket) {
    // Remove from queue if already there
    this.removeFromQueue(socket);
    
    this.queue.push(socket);
    socket.emit('matchmaking:status', { status: 'searching', position: this.queue.length });
    
    // Try to match players
    if (this.queue.length >= 2) {
      this.matchPlayers();
    }
  }

  removeFromQueue(socket) {
    const index = this.queue.findIndex(s => s.id === socket.id);
    if (index !== -1) {
      this.queue.splice(index, 1);
      socket.emit('matchmaking:status', { status: 'cancelled' });
    }
  }

  matchPlayers() {
    if (this.queue.length < 2) return;

    const player1 = this.queue.shift();
    const player2 = this.queue.shift();

    // Notify both players
    player1.emit('matchmaking:matched');
    player2.emit('matchmaking:matched');

    // Create game
    this.gameManager.createGame(player1, player2);
  }
}


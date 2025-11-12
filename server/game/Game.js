import { Player } from './Player.js';
import { PokerHandEvaluator } from './PokerHandEvaluator.js';
import { JokerManager } from './JokerManager.js';

export class Game {
  constructor(gameId, player1Data, player2Data) {
    this.gameId = gameId;
    this.players = [
      new Player(player1Data.id, player1Data.username, player1Data.socketId),
      new Player(player2Data.id, player2Data.username, player2Data.socketId)
    ];
    this.currentPlayerIndex = 0;
    this.round = 1;
    this.maxRounds = 5;
    this.turn = 1;
    this.maxTurnsPerRound = 3;
    this.evaluator = new PokerHandEvaluator();
    this.jokerManager = new JokerManager();
    this.status = 'waiting'; // waiting, playing, finished
  }

  initialize() {
    this.status = 'playing';
    // Deal initial hands
    this.players.forEach(player => {
      player.initializeDeck();
      player.drawCards(8); // Start with 8 cards
      // Give each player 3 random jokers
      player.jokers = this.jokerManager.getRandomJokers(3);
    });
    this.currentPlayerIndex = 0;
  }

  drawCards(playerIndex, count = 1) {
    const player = this.players[playerIndex];
    if (playerIndex !== this.currentPlayerIndex) return;
    
    for (let i = 0; i < count; i++) {
      if (player.deck.length > 0) {
        player.drawCard();
      }
    }
  }

  discardCards(playerIndex, cardIds) {
    const player = this.players[playerIndex];
    if (playerIndex !== this.currentPlayerIndex) return;
    
    player.discardCards(cardIds);
  }

  selectCards(playerIndex, cardIds) {
    const player = this.players[playerIndex];
    player.selectedCards = cardIds;
  }

  playHand(playerIndex, selectedCardIds) {
    const player = this.players[playerIndex];
    if (playerIndex !== this.currentPlayerIndex) {
      return { success: false, error: 'Not your turn' };
    }

    if (selectedCardIds.length < 1 || selectedCardIds.length > 5) {
      return { success: false, error: 'Invalid number of cards' };
    }

    const selectedCards = player.hand.filter(card => 
      selectedCardIds.includes(card.id)
    );

    // Evaluate poker hand
    const handResult = this.evaluator.evaluateHand(selectedCards);
    
    // Calculate base score
    let baseScore = handResult.score;
    
    // Apply joker multipliers and effects
    let finalScore = this.jokerManager.applyJokerEffects(
      player.jokers,
      selectedCards,
      baseScore,
      handResult.type
    );

    // Add chips
    player.chips += finalScore;
    
    // Remove played cards from hand
    player.hand = player.hand.filter(card => 
      !selectedCardIds.includes(card.id)
    );

    // End turn
    this.endTurn(playerIndex);

    return {
      success: true,
      handType: handResult.type,
      score: finalScore,
      chips: player.chips
    };
  }

  endTurn(playerIndex) {
    if (playerIndex !== this.currentPlayerIndex) return;

    this.turn++;
    
    // Check if round is over
    if (this.turn > this.maxTurnsPerRound) {
      this.endRound();
    } else {
      // Switch to other player
      this.currentPlayerIndex = (this.currentPlayerIndex + 1) % 2;
    }
  }

  endRound() {
    this.round++;
    this.turn = 1;
    
    if (this.round > this.maxRounds) {
      this.endGame();
    } else {
      // Reset for new round
      this.players.forEach(player => {
        player.drawCards(5); // Draw new cards for next round
      });
      this.currentPlayerIndex = 0;
    }
  }

  endGame() {
    this.status = 'finished';
    // Determine winner based on chips
    const winner = this.players[0].chips > this.players[1].chips ? 0 : 1;
    return {
      winner: this.players[winner].id,
      scores: this.players.map(p => ({ id: p.id, chips: p.chips }))
    };
  }

  getState() {
    return {
      gameId: this.gameId,
      round: this.round,
      maxRounds: this.maxRounds,
      turn: this.turn,
      maxTurnsPerRound: this.maxTurnsPerRound,
      currentPlayerIndex: this.currentPlayerIndex,
      status: this.status,
      players: this.players.map(p => ({
        id: p.id,
        username: p.username,
        chips: p.chips,
        jokers: p.jokers.map(j => ({ id: j.id, name: j.name, rarity: j.rarity }))
      }))
    };
  }
}


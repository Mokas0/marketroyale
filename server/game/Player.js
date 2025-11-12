export class Player {
  constructor(id, username, socketId) {
    this.id = id;
    this.username = username;
    this.socketId = socketId;
    this.deck = [];
    this.hand = [];
    this.discardPile = [];
    this.jokers = [];
    this.chips = 0;
    this.selectedCards = [];
  }

  initializeDeck() {
    // Standard 52-card deck
    const suits = ['hearts', 'diamonds', 'clubs', 'spades'];
    const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
    
    this.deck = [];
    suits.forEach(suit => {
      ranks.forEach((rank, index) => {
        this.deck.push({
          id: `${suit}_${rank}_${Math.random().toString(36).substr(2, 9)}`,
          suit,
          rank,
          value: rank === 'A' ? 1 : (index + 1),
          displayValue: rank
        });
      });
    });

    // Shuffle deck
    this.shuffleDeck();
  }

  shuffleDeck() {
    for (let i = this.deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.deck[i], this.deck[j]] = [this.deck[j], this.deck[i]];
    }
  }

  drawCard() {
    if (this.deck.length === 0) {
      // Reshuffle discard pile if deck is empty
      if (this.discardPile.length > 0) {
        this.deck = [...this.discardPile];
        this.discardPile = [];
        this.shuffleDeck();
      } else {
        return null;
      }
    }
    
    const card = this.deck.pop();
    this.hand.push(card);
    return card;
  }

  drawCards(count) {
    const drawn = [];
    for (let i = 0; i < count; i++) {
      const card = this.drawCard();
      if (card) drawn.push(card);
    }
    return drawn;
  }

  discardCards(cardIds) {
    const toDiscard = this.hand.filter(card => cardIds.includes(card.id));
    this.hand = this.hand.filter(card => !cardIds.includes(card.id));
    this.discardPile.push(...toDiscard);
    return toDiscard;
  }
}


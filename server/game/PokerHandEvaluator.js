export class PokerHandEvaluator {
  constructor() {
    this.handScores = {
      'High Card': 5,
      'Pair': 10,
      'Two Pair': 20,
      'Three of a Kind': 30,
      'Straight': 30,
      'Flush': 35,
      'Full House': 40,
      'Four of a Kind': 60,
      'Straight Flush': 100,
      'Royal Flush': 100
    };
  }

  evaluateHand(cards) {
    if (cards.length < 1) {
      return { type: 'High Card', score: 0, cards: [] };
    }

    // Sort cards by value
    const sorted = [...cards].sort((a, b) => {
      const valA = a.value === 1 ? 14 : a.value; // Ace high
      const valB = b.value === 1 ? 14 : b.value;
      return valA - valB;
    });

    const ranks = sorted.map(c => c.value === 1 ? 14 : c.value);
    const suits = sorted.map(c => c.suit);

    // Check for flush
    const isFlush = suits.every(suit => suit === suits[0]);

    // Check for straight
    const isStraight = this.isStraight(ranks);

    // Count rank frequencies
    const rankCounts = {};
    ranks.forEach(rank => {
      rankCounts[rank] = (rankCounts[rank] || 0) + 1;
    });

    const counts = Object.values(rankCounts).sort((a, b) => b - a);

    // Determine hand type
    let handType = 'High Card';
    let baseScore = 0;

    if (isStraight && isFlush) {
      if (ranks.includes(14) && ranks.includes(13) && ranks.includes(12) && 
          ranks.includes(11) && ranks.includes(10)) {
        handType = 'Royal Flush';
      } else {
        handType = 'Straight Flush';
      }
    } else if (counts[0] === 4) {
      handType = 'Four of a Kind';
    } else if (counts[0] === 3 && counts[1] === 2) {
      handType = 'Full House';
    } else if (isFlush) {
      handType = 'Flush';
    } else if (isStraight) {
      handType = 'Straight';
    } else if (counts[0] === 3) {
      handType = 'Three of a Kind';
    } else if (counts[0] === 2 && counts[1] === 2) {
      handType = 'Two Pair';
    } else if (counts[0] === 2) {
      handType = 'Pair';
    }

    baseScore = this.handScores[handType] || 5;

    // Add card values to score
    const cardValueSum = sorted.reduce((sum, card) => {
      const val = card.value === 1 ? 11 : (card.value > 10 ? 10 : card.value);
      return sum + val;
    }, 0);

    return {
      type: handType,
      score: baseScore + cardValueSum,
      cards: sorted
    };
  }

  isStraight(ranks) {
    const unique = [...new Set(ranks)].sort((a, b) => a - b);
    if (unique.length !== ranks.length) return false; // Must be all different
    
    // Check for normal straight
    for (let i = 1; i < unique.length; i++) {
      if (unique[i] !== unique[i - 1] + 1) {
        // Check for A-2-3-4-5 straight (wheel)
        if (unique.includes(14) && unique.includes(2) && unique.includes(3) && 
            unique.includes(4) && unique.includes(5)) {
          return true;
        }
        return false;
      }
    }
    return true;
  }
}


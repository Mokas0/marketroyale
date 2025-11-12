import { JOKERS } from '../data/jokers.js';

export class JokerManager {
  constructor() {
    this.jokers = JOKERS;
  }

  getRandomJokers(count) {
    const shuffled = [...this.jokers].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  }

  getJokerById(id) {
    return this.jokers.find(j => j.id === id);
  }

  applyJokerEffects(jokers, cards, baseScore, handType) {
    let finalScore = baseScore;
    let multiplier = 1;

    jokers.forEach(joker => {
      const effect = this.calculateJokerEffect(joker, cards, handType, baseScore);
      
      if (effect.type === 'multiply') {
        multiplier *= effect.value;
      } else if (effect.type === 'add') {
        finalScore += effect.value;
      } else if (effect.type === 'set') {
        finalScore = effect.value;
      }
    });

    return Math.floor(finalScore * multiplier);
  }

  calculateJokerEffect(joker, cards, handType, baseScore) {
    // Each joker has its own effect logic
    switch (joker.id) {
      case 'joker_1': // Common - Basic multiplier
        return { type: 'multiply', value: 1.5 };
      
      case 'joker_2': // Common - Add chips for pairs
        if (handType === 'Pair') {
          return { type: 'add', value: 10 };
        }
        return { type: 'add', value: 0 };
      
      case 'joker_3': // Common - Bonus for flush
        if (handType === 'Flush') {
          return { type: 'multiply', value: 1.3 };
        }
        return { type: 'multiply', value: 1 };
      
      case 'joker_4': // Common - Bonus for high cards
        const highCards = cards.filter(c => c.value >= 10 || c.value === 1).length;
        return { type: 'add', value: highCards * 5 };
      
      case 'joker_5': // Common - Small multiplier
        return { type: 'multiply', value: 1.2 };
      
      case 'joker_6': // Rare - Strong multiplier
        return { type: 'multiply', value: 2 };
      
      case 'joker_7': // Rare - Bonus for three of a kind
        if (handType === 'Three of a Kind') {
          return { type: 'multiply', value: 1.5 };
        }
        return { type: 'multiply', value: 1 };
      
      case 'joker_8': // Rare - Bonus for straight
        if (handType === 'Straight' || handType === 'Straight Flush') {
          return { type: 'add', value: 30 };
        }
        return { type: 'add', value: 0 };
      
      case 'joker_9': // Rare - Multiplier based on hand size
        return { type: 'multiply', value: 1 + (cards.length * 0.1) };
      
      case 'joker_10': // Rare - Bonus for full house
        if (handType === 'Full House') {
          return { type: 'multiply', value: 1.8 };
        }
        return { type: 'multiply', value: 1 };
      
      case 'joker_11': // Epic - Very strong multiplier
        return { type: 'multiply', value: 2.5 };
      
      case 'joker_12': // Epic - Bonus for four of a kind
        if (handType === 'Four of a Kind') {
          return { type: 'multiply', value: 2 };
        }
        return { type: 'multiply', value: 1 };
      
      case 'joker_13': // Epic - Bonus for royal flush
        if (handType === 'Royal Flush') {
          return { type: 'multiply', value: 3 };
        }
        return { type: 'multiply', value: 1 };
      
      case 'joker_14': // Epic - Multiplier based on card values
        const avgValue = cards.reduce((sum, c) => sum + (c.value === 1 ? 11 : c.value), 0) / cards.length;
        return { type: 'multiply', value: 1 + (avgValue / 20) };
      
      case 'joker_15': // Epic - Bonus for straight flush
        if (handType === 'Straight Flush') {
          return { type: 'add', value: 100 };
        }
        return { type: 'add', value: 0 };
      
      case 'joker_16': // Legendary - Massive multiplier
        return { type: 'multiply', value: 3 };
      
      case 'joker_17': // Legendary - Double score for specific hands
        if (['Full House', 'Four of a Kind', 'Straight Flush', 'Royal Flush'].includes(handType)) {
          return { type: 'multiply', value: 2 };
        }
        return { type: 'multiply', value: 1 };
      
      case 'joker_18': // Legendary - Exponential bonus
        return { type: 'multiply', value: 1 + (baseScore / 100) };
      
      case 'joker_19': // Legendary - Bonus for all face cards
        const allFace = cards.every(c => c.value >= 11 || c.value === 1);
        if (allFace) {
          return { type: 'multiply', value: 2.5 };
        }
        return { type: 'multiply', value: 1 };
      
      case 'joker_20': // Legendary - Combo multiplier
        return { type: 'multiply', value: 2.2 };
      
      case 'joker_21': // Mythic - Game breaking multiplier
        return { type: 'multiply', value: 4 };
      
      case 'joker_22': // Mythic - Perfect hand bonus
        if (handType === 'Royal Flush') {
          return { type: 'multiply', value: 5 };
        }
        return { type: 'multiply', value: 1.5 };
      
      case 'joker_23': // Mythic - Score doubler
        return { type: 'multiply', value: 2 };
      
      case 'joker_24': // Mythic - Ultimate multiplier
        return { type: 'multiply', value: 3.5 };
      
      case 'joker_25': // Mythic - God tier
        return { type: 'multiply', value: 5 };
      
      default:
        return { type: 'multiply', value: 1 };
    }
  }
}


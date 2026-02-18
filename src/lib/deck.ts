import type { Card, NumberCard, WildCard, ActionCard } from './types'
import { DECK_COMPOSITION } from './constants'

/**
 * Generate a unique ID for a card
 */
function generateCardId(): string {
  return crypto.randomUUID()
}

/**
 * Create the full 120-card deck
 */
export function createDeck(): Card[] {
  const deck: Card[] = []

  // Add number cards (2-11, 10 of each = 100 cards)
  for (const value of DECK_COMPOSITION.numberCards.values) {
    for (let i = 0; i < DECK_COMPOSITION.numberCards.countPerValue; i++) {
      const card: NumberCard = {
        id: generateCardId(),
        type: 'number',
        value,
      }
      deck.push(card)
    }
  }

  // Add wild cards (4)
  for (let i = 0; i < DECK_COMPOSITION.wildCards; i++) {
    const card: WildCard = {
      id: generateCardId(),
      type: 'wild',
    }
    deck.push(card)
  }

  // Add action cards
  const actionTypes: Array<'jump' | 'back' | 'steal' | 'boom'> = ['jump', 'back', 'steal', 'boom']
  for (const actionType of actionTypes) {
    const count = DECK_COMPOSITION[`${actionType}Cards` as keyof typeof DECK_COMPOSITION] as number
    for (let i = 0; i < count; i++) {
      const card: ActionCard = {
        id: generateCardId(),
        type: actionType,
      }
      deck.push(card)
    }
  }

  return deck
}

/**
 * Fisher-Yates shuffle algorithm
 * Returns a new shuffled array (does not mutate original)
 */
export function shuffleDeck(deck: Card[]): Card[] {
  const shuffled = [...deck]

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }

  return shuffled
}

/**
 * Draw a card from the top of a pile
 * Returns [drawnCard, remainingPile] or [null, pile] if empty
 */
export function drawCard(pile: Card[]): [Card | null, Card[]] {
  if (pile.length === 0) {
    return [null, pile]
  }

  const [card, ...remaining] = pile
  return [card, remaining]
}

/**
 * Add a card to the top of a pile
 * Returns new pile (does not mutate)
 */
export function addToPile(pile: Card[], card: Card): Card[] {
  return [card, ...pile]
}

/**
 * Create and shuffle a new deck ready for play
 */
export function createShuffledDeck(): Card[] {
  return shuffleDeck(createDeck())
}

/**
 * Check if a card is a number card
 */
export function isNumberCard(card: Card): card is NumberCard {
  return card.type === 'number'
}

/**
 * Check if a card is a wild card
 */
export function isWildCard(card: Card): card is WildCard {
  return card.type === 'wild'
}

/**
 * Check if a card is an action card
 */
export function isActionCard(card: Card): card is ActionCard {
  return ['jump', 'back', 'steal', 'boom'].includes(card.type)
}

/**
 * Get the numeric value of a card (for sorting/comparison)
 * Wild cards return 0, action cards return -1
 */
export function getCardValue(card: Card): number {
  if (isNumberCard(card)) {
    return card.value
  }
  if (isWildCard(card)) {
    return 0
  }
  return -1 // Action cards
}

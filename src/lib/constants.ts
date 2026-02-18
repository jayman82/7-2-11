import type { CardType } from './types'

// Deck composition
export const DECK_COMPOSITION = {
  numberCards: {
    values: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    countPerValue: 10,
  },
  wildCards: 4,
  jumpCards: 4,
  backCards: 4,
  stealCards: 4,
  boomCards: 4,
} as const

export const TOTAL_DECK_SIZE =
  DECK_COMPOSITION.numberCards.values.length * DECK_COMPOSITION.numberCards.countPerValue +
  DECK_COMPOSITION.wildCards +
  DECK_COMPOSITION.jumpCards +
  DECK_COMPOSITION.backCards +
  DECK_COMPOSITION.stealCards +
  DECK_COMPOSITION.boomCards // = 120

// Scoring constants
export const SCORING = {
  // Complete runs (5 cards)
  runs: {
    low: { start: 2, end: 6, points: 20 },      // 2-3-4-5-6
    high: { start: 7, end: 11, points: 45 },    // 7-8-9-10-11
    standard: { points: 10 },                    // Any other 5-card sequence
  },

  // Special card values (outside of 7-11 run)
  specials: {
    seven: 14,      // +14 points
    eleven: -22,    // -22 points
  },

  // Penalties
  penalties: {
    actionCard: -10,           // Action card left in hand
    nonRunCardMultiplier: -1,  // -face value for non-run cards
  },

  // Wild card
  wild: {
    scoreValue: 0, // Contributes nothing, but prevents negatives
  },
} as const

// Game configuration
export const GAME_CONFIG = {
  slotsPerPlayer: 5,
  minPlayers: 2,
  maxPlayers: 4, // MVP limit (can expand to 8 later)

  shortGame: {
    rounds: 7,
    doubledScoringRounds: [] as number[],
  },
  longGame: {
    rounds: 11,
    doubledScoringRounds: [8, 9, 10, 11],
  },
} as const

// CPU settings
export const CPU_CONFIG = {
  turnDelayMs: 1500,      // Delay before CPU makes a move
  animationDelayMs: 500,  // Delay for card animations
} as const

// Card display
export const CARD_LABELS: Record<CardType, string> = {
  number: '',
  wild: 'W',
  jump: 'JUMP',
  back: 'BACK',
  steal: 'STEAL',
  boom: 'BOOM',
}

export const CARD_COLORS: Record<CardType, string> = {
  number: 'bg-white text-slate-900',
  wild: 'bg-purple-500 text-white',
  jump: 'bg-yellow-500 text-slate-900',
  back: 'bg-blue-500 text-white',
  steal: 'bg-red-500 text-white',
  boom: 'bg-orange-500 text-white',
}

// CPU Names
export const CPU_NAMES = [
  'CPU Alpha',
  'CPU Beta',
  'CPU Gamma',
  'CPU Delta',
  'CPU Epsilon',
  'CPU Zeta',
  'CPU Eta',
]

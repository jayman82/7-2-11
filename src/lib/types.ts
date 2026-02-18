// Card Types
export type CardType = 'number' | 'wild' | 'jump' | 'back' | 'steal' | 'boom'

export type ActionCardType = 'jump' | 'back' | 'steal' | 'boom'

export interface BaseCard {
  id: string
  type: CardType
}

export interface NumberCard extends BaseCard {
  type: 'number'
  value: number // 2-11
}

export interface WildCard extends BaseCard {
  type: 'wild'
}

export interface ActionCard extends BaseCard {
  type: ActionCardType
}

export type Card = NumberCard | WildCard | ActionCard

// Player Types
export interface PlayerSlot {
  card: Card | null
  faceUp: boolean
}

export interface Player {
  id: string
  name: string
  isHuman: boolean
  slots: [PlayerSlot, PlayerSlot, PlayerSlot, PlayerSlot, PlayerSlot] // Always 5 slots
  cumulativeScore: number
}

// Game State Types
export type GamePhase = 'setup' | 'playing' | 'roundEnd' | 'gameEnd'

export type PlayDirection = 1 | -1 // 1 = clockwise, -1 = counter-clockwise

export interface GameState {
  // Players
  players: Player[]
  currentPlayerIndex: number
  playDirection: PlayDirection

  // Cards
  drawPile: Card[]
  discardPile: Card[]

  // Game progress
  phase: GamePhase
  currentRound: number
  totalRounds: number // 7 for short game, 11 for long

  // Round state
  roundEnder: string | null // Player ID who triggered round end
  finalTurnsRemaining: number // Countdown for other players' final turns

  // Action card state
  pendingAction: ActionCardType | null
  skippedPlayers: string[] // Player IDs to skip
}

// Scoring Types
export interface RunResult {
  cards: Card[]
  startValue: number
  endValue: number
  isComplete: boolean // All 5 cards form a run
  points: number
}

export interface PlayerScore {
  playerId: string
  runPoints: number
  sevenBonus: number
  elevenPenalty: number
  nonRunPenalty: number
  actionCardPenalty: number
  totalRoundScore: number
  breakdown: ScoreBreakdown
}

export interface ScoreBreakdown {
  runs: RunResult[]
  sevensOutsideRun: number
  elevensOutsideRun: number
  nonRunCards: Card[]
  actionCardsInHand: Card[]
}

// Game Configuration
export interface GameConfig {
  playerName: string
  cpuCount: 1 | 2 | 3
  gameMode: 'short' | 'long'
}

// CPU Types
export type CPUDifficulty = 'easy' | 'medium' | 'hard'

export interface CPUDecision {
  action: 'drawPile' | 'drawDiscard'
  targetSlot: number // 0-4, which slot to replace
  shouldFlipInstead: boolean // Discard and flip instead of replace
}

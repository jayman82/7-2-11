import { create } from 'zustand'
import type {
  GameState,
  GameConfig,
  Player,
  Card,
  PlayDirection,
  ActionCard,
} from '@/lib/types'
import { createShuffledDeck, drawCard, addToPile } from '@/lib/deck'
import { GAME_CONFIG, CPU_NAMES } from '@/lib/constants'

interface GameStore extends GameState {
  // Setup actions
  startGame: (config: GameConfig) => void
  resetGame: () => void

  // Turn actions
  drawFromPile: () => Card | null
  drawFromDiscard: () => Card | null
  replaceCard: (playerIndex: number, slotIndex: number, newCard: Card) => Card | null
  discardCard: (card: Card) => void
  flipCard: (playerIndex: number, slotIndex: number) => void

  // Turn management
  endTurn: () => void
  skipPlayer: (playerId: string) => void
  reverseDirection: () => void

  // Action card handling
  executeActionCard: (card: ActionCard, playerIndex: number) => void
  clearPendingAction: () => void

  // Round management
  checkRoundEnd: () => boolean
  endRound: () => void
  startNextRound: () => void

  // Utility
  getCurrentPlayer: () => Player | null
  getPlayerById: (id: string) => Player | null
}

const initialState: GameState = {
  players: [],
  currentPlayerIndex: 0,
  playDirection: 1,
  drawPile: [],
  discardPile: [],
  phase: 'setup',
  currentRound: 0,
  totalRounds: 7,
  roundEnder: null,
  finalTurnsRemaining: 0,
  pendingAction: null,
  skippedPlayers: [],
}

export const useGameStore = create<GameStore>((set, get) => ({
  ...initialState,

  // Setup actions
  startGame: (config: GameConfig) => {
    const deck = createShuffledDeck()
    const players: Player[] = []

    // Create human player
    players.push(createPlayer(config.playerName, true))

    // Create CPU players
    for (let i = 0; i < config.cpuCount; i++) {
      players.push(createPlayer(CPU_NAMES[i], false))
    }

    // Deal cards to each player
    let currentDeck = deck
    for (const player of players) {
      for (let slot = 0; slot < GAME_CONFIG.slotsPerPlayer; slot++) {
        const [card, remaining] = drawCard(currentDeck)
        if (card) {
          player.slots[slot] = { card, faceUp: false }
          currentDeck = remaining
        }
      }
    }

    // Put one card face-up on discard pile to start
    const [firstDiscard, remainingDeck] = drawCard(currentDeck)

    set({
      players,
      currentPlayerIndex: 0,
      playDirection: 1,
      drawPile: remainingDeck,
      discardPile: firstDiscard ? [firstDiscard] : [],
      phase: 'playing',
      currentRound: 1,
      totalRounds: config.gameMode === 'short'
        ? GAME_CONFIG.shortGame.rounds
        : GAME_CONFIG.longGame.rounds,
      roundEnder: null,
      finalTurnsRemaining: 0,
      pendingAction: null,
      skippedPlayers: [],
    })
  },

  resetGame: () => set(initialState),

  // Turn actions
  drawFromPile: () => {
    const { drawPile, discardPile } = get()
    let pile = drawPile

    // If draw pile is empty, shuffle discard pile (except top card)
    if (pile.length === 0 && discardPile.length > 1) {
      const [topDiscard] = discardPile
      pile = createShuffledDeck() // For now, just create new deck
      // TODO: Properly reshuffle discard pile
      set({ discardPile: [topDiscard] })
    }

    const [card, remaining] = drawCard(pile)
    if (card) {
      set({ drawPile: remaining })
    }
    return card
  },

  drawFromDiscard: () => {
    const { discardPile } = get()
    const [card, remaining] = drawCard(discardPile)
    if (card) {
      set({ discardPile: remaining })
    }
    return card
  },

  replaceCard: (playerIndex: number, slotIndex: number, newCard: Card) => {
    const { players } = get()
    const player = players[playerIndex]
    if (!player) return null

    const oldCard = player.slots[slotIndex].card
    const newSlots = [...player.slots] as Player['slots']
    newSlots[slotIndex] = { card: newCard, faceUp: true }

    const newPlayers = [...players]
    newPlayers[playerIndex] = { ...player, slots: newSlots }

    set({ players: newPlayers })
    return oldCard
  },

  discardCard: (card: Card) => {
    const { discardPile } = get()
    set({ discardPile: addToPile(discardPile, card) })
  },

  flipCard: (playerIndex: number, slotIndex: number) => {
    const { players } = get()
    const player = players[playerIndex]
    if (!player) return

    const newSlots = [...player.slots] as Player['slots']
    newSlots[slotIndex] = { ...newSlots[slotIndex], faceUp: true }

    const newPlayers = [...players]
    newPlayers[playerIndex] = { ...player, slots: newSlots }

    set({ players: newPlayers })
  },

  // Turn management
  endTurn: () => {
    const {
      players,
      currentPlayerIndex,
      playDirection,
      skippedPlayers,
      roundEnder,
      finalTurnsRemaining,
    } = get()

    // Check if round is ending
    if (roundEnder) {
      if (finalTurnsRemaining <= 1) {
        set({ phase: 'roundEnd' })
        return
      }
      set({ finalTurnsRemaining: finalTurnsRemaining - 1 })
    }

    // Find next player (skip if in skippedPlayers)
    let nextIndex = currentPlayerIndex
    let attempts = 0

    do {
      nextIndex = (nextIndex + playDirection + players.length) % players.length
      attempts++
    } while (
      skippedPlayers.includes(players[nextIndex].id) &&
      attempts < players.length
    )

    // Clear the skipped player after they've been skipped
    const newSkipped = skippedPlayers.filter(id => id !== players[nextIndex].id)

    set({
      currentPlayerIndex: nextIndex,
      skippedPlayers: newSkipped,
    })
  },

  skipPlayer: (playerId: string) => {
    const { skippedPlayers } = get()
    set({ skippedPlayers: [...skippedPlayers, playerId] })
  },

  reverseDirection: () => {
    const { playDirection } = get()
    set({ playDirection: (playDirection * -1) as PlayDirection })
  },

  // Action card handling
  executeActionCard: (card: ActionCard, playerIndex: number) => {
    const { players, playDirection } = get()
    const store = get()

    switch (card.type) {
      case 'jump': {
        // Skip the next player
        const nextIndex = (playerIndex + playDirection + players.length) % players.length
        store.skipPlayer(players[nextIndex].id)
        break
      }

      case 'back': {
        // Reverse play direction
        store.reverseDirection()
        break
      }

      case 'steal': {
        // TODO: Implement steal - need UI to select opponent's card
        set({ pendingAction: 'steal' })
        break
      }

      case 'boom': {
        // Skip all other players (you go again)
        for (let i = 0; i < players.length; i++) {
          if (i !== playerIndex) {
            store.skipPlayer(players[i].id)
          }
        }
        break
      }
    }

    // Discard the action card after execution
    store.discardCard(card)
  },

  clearPendingAction: () => set({ pendingAction: null }),

  // Round management
  checkRoundEnd: () => {
    const { players, roundEnder } = get()

    // Already triggered
    if (roundEnder) return true

    // Check if any player has all cards face-up
    for (const player of players) {
      const allFaceUp = player.slots.every(slot => slot.faceUp)
      if (allFaceUp) {
        const otherPlayersCount = players.length - 1
        set({
          roundEnder: player.id,
          finalTurnsRemaining: otherPlayersCount,
        })
        return true
      }
    }

    return false
  },

  endRound: () => {
    set({ phase: 'roundEnd' })
  },

  startNextRound: () => {
    const { players, currentRound, totalRounds } = get()

    if (currentRound >= totalRounds) {
      set({ phase: 'gameEnd' })
      return
    }

    // Reset for new round
    const deck = createShuffledDeck()
    let currentDeck = deck

    // Reset player slots
    const newPlayers = players.map(player => {
      const newSlots: Player['slots'] = [
        { card: null, faceUp: false },
        { card: null, faceUp: false },
        { card: null, faceUp: false },
        { card: null, faceUp: false },
        { card: null, faceUp: false },
      ]

      // Deal new cards
      for (let slot = 0; slot < GAME_CONFIG.slotsPerPlayer; slot++) {
        const [card, remaining] = drawCard(currentDeck)
        if (card) {
          newSlots[slot] = { card, faceUp: false }
          currentDeck = remaining
        }
      }

      return { ...player, slots: newSlots }
    })

    // Put one card face-up on discard pile
    const [firstDiscard, remainingDeck] = drawCard(currentDeck)

    set({
      players: newPlayers,
      currentPlayerIndex: 0,
      playDirection: 1,
      drawPile: remainingDeck,
      discardPile: firstDiscard ? [firstDiscard] : [],
      phase: 'playing',
      currentRound: currentRound + 1,
      roundEnder: null,
      finalTurnsRemaining: 0,
      pendingAction: null,
      skippedPlayers: [],
    })
  },

  // Utility
  getCurrentPlayer: () => {
    const { players, currentPlayerIndex } = get()
    return players[currentPlayerIndex] || null
  },

  getPlayerById: (id: string) => {
    const { players } = get()
    return players.find(p => p.id === id) || null
  },
}))

// Helper function to create a player
function createPlayer(name: string, isHuman: boolean): Player {
  return {
    id: crypto.randomUUID(),
    name,
    isHuman,
    slots: [
      { card: null, faceUp: false },
      { card: null, faceUp: false },
      { card: null, faceUp: false },
      { card: null, faceUp: false },
      { card: null, faceUp: false },
    ],
    cumulativeScore: 0,
  }
}

// Type alias for convenience
export type { GameStore }

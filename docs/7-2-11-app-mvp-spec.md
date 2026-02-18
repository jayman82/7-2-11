# 7-2-11: Card Game App — MVP Specification

## Overview

**7-2-11** is a card game for 2-8 players focused on building sequential runs of 5 cards. This document provides specifications for building an MVP app version to validate gameplay and drive interest toward a future physical release.

---

## Game Rules (Clarified for Implementation)

### Deck Composition (56 cards total)
| Card Type | Quantity | Description |
|-----------|----------|-------------|
| Number cards (2-11) | 10 each (100 total) | Standard face value cards |
| Wild | 4 | Can substitute for any number |
| Jump | 4 | Skip target player's next turn |
| Back | 4 | Reverse play direction |
| Steal | 4 | Take one of opponent's shown cards |
| Boom | 4 | Skip all opponents, player draws again |

### Setup
1. Each player is dealt 5 cards face-down in a horizontal row
2. Players cannot look at their face-down cards
3. Remaining cards form the draw pile
4. Top card of draw pile starts the discard pile
5. Each player flips one card of their choice to begin

### Turn Structure
On their turn, a player:
1. **Draws** one card from either the draw pile OR top of discard pile
2. **Plays** the card by either:
   - Replacing a face-up card in their row (old card goes to discard)
   - Replacing a face-down card in their row (old card goes to discard — cannot peek first)
   - Discarding the drawn card AND flipping one face-down card
3. **Exception**: If only 1 face-down card remains, player may discard without flipping (passing until ready to end)

### Action Card Rules (RESOLVED AMBIGUITIES)

**When to play:** Action cards are played immediately when drawn, BEFORE the normal play/discard step. After the action resolves, the action card goes to the discard pile (not into the player's row).

**If an action card is in your row** (dealt at start or placed by mistake): It stays there as a -10 liability. Shown action cards in your row CANNOT be activated.

| Card | Effect |
|------|--------|
| **Wild** | Not an action card. Placed in row like a number card. Acts as any number for run purposes. |
| **Jump** | Choose one opponent. That player's next turn is skipped. |
| **Back** | Reverse the direction of play immediately. |
| **Steal** | Take one face-up card from any opponent's row and place it directly into your row (replacing one of your cards, which goes to discard). Target opponent draws a replacement card and places it face-up in that slot. Cannot steal face-down cards or Wild cards. |
| **Boom** | All opponents skip their next turn. Player immediately draws again and takes another full turn. |

### Round End
1. Round ends when any player has all 5 cards face-up
2. All other players get ONE final turn
3. After final turns, all remaining face-down cards are flipped
4. Scoring is calculated

### Scoring System

#### Complete Runs (all 5 cards sequential)
| Run | Points |
|-----|--------|
| 2-3-4-5-6 | 20 pts |
| 7-8-9-10-11 | 45 pts |
| Any other 5-card run (e.g., 3-4-5-6-7) | 10 pts |

#### Special Card Values
| Situation | Points |
|-----------|--------|
| 7 in the 7-8-9-10-11 run | Part of 45 pts (no extra) |
| 7 NOT in a complete 5-card run | +14 pts (always positive) |
| 11 in the 7-8-9-10-11 run | Part of 45 pts (no extra) |
| 11 NOT in a complete 5-card run | -22 pts (always negative) |
| Wild card | 0 pts (prevents negative, but adds nothing) |
| Action card in row | -10 pts each |

#### Partial Runs & Non-Run Cards (RESOLVED AMBIGUITY)
- **Partial runs (2-4 consecutive cards)**: No points, cards score individually
- **Non-run number cards**: Negative face value (e.g., a 5 not in any run = -5)
- **Exception for 7s and 11s**: These ALWAYS use their special scoring (+14 or -22) regardless of partial run status

#### Scoring Examples
| Final Hand | Calculation | Total |
|------------|-------------|-------|
| 2-3-4-5-6 | Complete low run | +20 |
| 7-8-9-10-11 | Complete high run | +45 |
| 4-5-6-7-8 | Complete mid run | +10 |
| 2-3-4-5-9 | Partial run (no pts) + 9 not in run | -9 |
| 2-3-4-7-11 | Partial (no pts) + 7 bonus + 11 penalty | +14 - 22 = -8 |
| Wild-3-4-5-6 | Wild completes the run | +20 |
| 7-7-8-9-Jump | Partial (7-8-9, no pts) + extra 7 + Jump | +14 - 10 = +4 |

### Game Length
- **Short game**: 7 rounds
- **Long game**: 11 rounds (rounds 8-11 have DOUBLED scoring)

### Winning
Highest cumulative score after all rounds wins.

---

## MVP Feature Scope

### Phase 1: Core Game (MVP)
- [ ] Single-device hot-seat multiplayer (2-4 players)
- [ ] Complete game loop (deal → play → score → next round)
- [ ] All card types implemented with rules above
- [ ] Automatic scoring calculation
- [ ] Running score display across rounds
- [ ] Short game mode (7 rounds)
- [ ] Basic UI showing each player's row, draw pile, discard pile
- [ ] "Hide hand" transition screen between player turns

### Phase 2: Enhanced MVP
- [ ] AI opponent (single player vs CPU)
- [ ] Long game mode (11 rounds with doubled scoring)
- [ ] 5-8 player support
- [ ] Animations for card flips, steals, etc.
- [ ] Sound effects
- [ ] Tutorial/rules reference

### Phase 3: Future (Post-MVP)
- [ ] Online multiplayer
- [ ] Friends list / matchmaking
- [ ] Statistics tracking
- [ ] Achievements
- [ ] Deck customization / themes

---

## Technical Recommendations

### Platform Options
1. **Web app (recommended for MVP)**: React or vanilla JS, playable on any device
2. **React Native / Flutter**: If mobile-first is preferred
3. **Unity**: Overkill for MVP, but easier path to rich animations later

### Suggested Stack for Web MVP
```
Frontend: React + TypeScript
State Management: Zustand or Redux
Styling: Tailwind CSS
Testing: Jest + React Testing Library
Build: Vite
Deployment: Vercel or Netlify
```

### Key Data Structures

```typescript
type CardType = 'number' | 'wild' | 'jump' | 'back' | 'steal' | 'boom';

interface Card {
  id: string;
  type: CardType;
  value?: number; // 2-11 for number cards, undefined for action/wild
}

interface PlayerSlot {
  card: Card;
  faceUp: boolean;
}

interface Player {
  id: string;
  name: string;
  slots: PlayerSlot[]; // Always 5 slots
  score: number; // Cumulative across rounds
}

interface GameState {
  players: Player[];
  currentPlayerIndex: number;
  playDirection: 1 | -1;
  drawPile: Card[];
  discardPile: Card[];
  currentRound: number;
  totalRounds: 7 | 11;
  phase: 'playing' | 'finalTurns' | 'scoring' | 'gameOver';
  finalTurnsRemaining: number; // Countdown after someone goes out
}
```

### Core Functions to Implement
1. `initializeDeck()` — Create and shuffle 56-card deck
2. `dealCards(players)` — Deal 5 face-down cards to each player
3. `drawCard(source: 'deck' | 'discard')` — Draw from pile
4. `playCard(card, targetSlot)` — Place card, handle discard
5. `executeActionCard(card, targets?)` — Handle Jump/Back/Steal/Boom
6. `checkRoundEnd()` — Detect if any player has 5 face-up cards
7. `calculateScore(player)` — Apply all scoring rules
8. `detectRuns(cards)` — Find complete and partial runs
9. `advanceTurn()` — Move to next player, handle skips and direction

---

## UI/UX Guidelines

### Main Game Screen Layout
```
┌─────────────────────────────────────────┐
│  Round 3/7          Score: P1: 45  P2: 32 │
├─────────────────────────────────────────┤
│                                         │
│   Opponent's Row (smaller, top)         │
│   [?] [?] [7] [?] [3]                   │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│      [Draw]        [Discard: 5]         │
│       Pile                              │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│   Your Row (larger, bottom)             │
│   [?] [4] [5] [6] [?]                   │
│                                         │
│   [ Rearrange Cards ]                   │
│                                         │
└─────────────────────────────────────────┘
```

### Player Turn Flow
1. Show "Player X's Turn" transition screen
2. Player taps Draw Pile or Discard Pile
3. Drawn card appears with options:
   - Tap a slot in row to replace that card
   - Tap "Discard" button (then must tap a face-down card to flip, unless only 1 remains)
4. If action card drawn, show action UI first
5. Turn ends, transition to next player

### Important UX Considerations
- Face-down cards should look clearly different from face-up
- Make it obvious whose turn it is
- Discard pile should show top card clearly
- Scoring breakdown should be shown at round end (not just total)
- Provide "Rules" button accessible at all times

---

## Testing Priorities

1. **Scoring edge cases**: All combinations of 7s, 11s, wilds, partial runs
2. **Action card interactions**: Steal + Boom in same round, multiple Jumps, etc.
3. **Round end timing**: Final turns count correctly
4. **Deck exhaustion**: Reshuffle discard pile when draw pile empty
5. **Direction changes**: Back card correctly reverses play

---

## Open Questions for Product Decision

1. Should Wild cards be stealable? (Current spec: No)
2. If deck runs out mid-turn, reshuffle immediately or end round?
3. Can a player choose NOT to play a Boom/Jump if they draw one?
4. Should there be a "rematch" button or return to menu after game?

---

## File Structure Suggestion

```
/src
  /components
    Card.tsx
    PlayerRow.tsx
    GameBoard.tsx
    ScoreDisplay.tsx
    ActionCardModal.tsx
    TurnTransition.tsx
  /hooks
    useGameState.ts
    useScoring.ts
  /utils
    deck.ts
    scoring.ts
    gameLogic.ts
  /types
    index.ts
  App.tsx
  main.tsx
```

---

## Getting Started

1. Set up React + TypeScript project with Vite
2. Implement Card and deck utilities first
3. Build static UI with placeholder data
4. Add game state management
5. Implement turn flow without action cards
6. Add scoring logic
7. Implement action cards one at a time
8. Add player transitions for hot-seat play
9. Polish UI and add round/game end screens
10. Test extensively with edge cases

Good luck! 🎴

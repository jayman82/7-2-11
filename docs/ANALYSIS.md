# 7-2-11 Project Analysis

> Generated: December 2024
> Purpose: Document findings from docs review and reference project analysis

---

## 1. Project Overview

### What is 7-2-11?

**7-2-11** is a strategic card game designed for 2-8 players that focuses on building sequential runs of 5 cards. The digital MVP aims to validate gameplay mechanics and build interest toward a future physical card release.

### Game Components

| Component | Count | Description |
|-----------|-------|-------------|
| Number Cards | 100 | Values 2-11, ten of each |
| Wild Cards | 4 | Substitute for any number |
| Jump Cards | 4 | Skip opponent's turn |
| Back Cards | 4 | Reverse play direction |
| Steal Cards | 4 | Take opponent's shown card |
| Boom Cards | 4 | Skip all opponents, draw again |
| **Total** | **120** | Full deck |

### Core Mechanics

- **Hidden/Revealed Information**: Players start with 5 face-down cards, gradually revealing them
- **Run Building**: Goal is to build sequential runs of 5 cards (e.g., 3-4-5-6-7)
- **Risk/Reward**: Blind card replacement vs. strategic revealed swaps
- **Player Interaction**: Action cards disrupt opponents

---

## 2. Scoring System

### Complete Runs (5 consecutive cards)

| Run | Points | Notes |
|-----|--------|-------|
| 2-3-4-5-6 | +20 | Low run bonus |
| 7-8-9-10-11 | +45 | High run bonus |
| Any other 5-card sequence | +10 | Standard run |

### Special Card Values

| Card | Condition | Points |
|------|-----------|--------|
| 7 | Not in 7-11 run | +14 |
| 11 | Not in 7-11 run | -22 |
| Wild | In any position | 0 (prevents negatives) |
| Action cards | Left in hand | -10 each |
| Other numbers | Not in run | -face value |

### Game Length

| Mode | Rounds | Special Rules |
|------|--------|---------------|
| Short | 7 | Standard scoring |
| Long | 11 | Rounds 8-11 have doubled scoring |

---

## 3. Turn Structure

```
┌─────────────────────────────────────────────────────────┐
│                      TURN FLOW                          │
├─────────────────────────────────────────────────────────┤
│  1. DRAW                                                │
│     └── From draw pile OR discard pile                  │
│                                                         │
│  2. IF ACTION CARD DRAWN                                │
│     └── Execute immediately (Jump/Back/Steal/Boom)      │
│     └── Then continue to step 3                         │
│                                                         │
│  3. PLAY (choose one)                                   │
│     ├── Replace a face-UP card (discard old)            │
│     ├── Replace a face-DOWN card (blind swap)           │
│     └── Discard drawn card + flip a face-down           │
│                                                         │
│  4. EXCEPTION                                           │
│     └── If only 1 face-down remains: can discard        │
│         without flipping                                │
│                                                         │
│  5. END TURN                                            │
│     └── Next player (or skip if Jump/Boom active)       │
└─────────────────────────────────────────────────────────┘
```

### Round End Condition

Round ends when **any player** has all 5 cards face-up. All other players get one final turn, then scoring occurs.

---

## 4. Technical Analysis

### Reference Projects Reviewed

| Project | Stack | Relevance |
|---------|-------|-----------|
| **Vantage** | React 19 + TS + Vite + Tailwind, Python Lambda | Frontend patterns, component organization |
| **Sourcery** | React 18 + TS + Vite + Tailwind, Python Lambda | State management, error handling patterns |

### Patterns to Adopt

1. **Type-Safe State Management**
   - Zustand for game state (simpler than Redux for this use case)
   - Zod for runtime validation of game state

2. **Component Organization**
   ```
   components/
   ├── Board/        # Main game area
   ├── PlayerHand/   # Individual player display
   ├── Card/         # Card component with flip animation
   ├── Scoring/      # Score breakdown display
   └── ui/           # Shared primitives
   ```

3. **Custom Hooks for Game Logic**
   - `useGameEngine` - Turn orchestration
   - `useScoring` - Score calculation
   - `useCPU` - AI decision making

4. **Error Handling**
   - Structured error codes for invalid moves
   - Clear user feedback on rule violations

### Patterns NOT Needed (Simplified)

- AWS infrastructure (Vercel/Netlify instead)
- Lambda backend (client-side only for MVP)
- Database (localStorage for persistence)
- Authentication (single player game)
- Multi-tenant architecture

---

## 5. MVP Scope Decision

### Original Docs Proposal: Hot-Seat Multiplayer
- 2-4 human players sharing one device
- "Pass device" screen between turns
- All players are human

### Revised Approach: Single Player + CPU
- 1 human player
- 1-3 CPU opponents (player chooses)
- No device passing needed
- CPU turns auto-play with animation delay

### Rationale for Change

| Factor | Hot-Seat | Single + CPU |
|--------|----------|--------------|
| UX Complexity | High (hide/show hands) | Low (your hand always visible) |
| Turn Flow | Manual transitions | Automatic CPU turns |
| Replayability | Needs multiple people | Can play solo anytime |
| AI Required | Phase 2 | Phase 1 |
| Testing | Harder (multi-user flows) | Easier (deterministic CPU) |

---

## 6. Key Implementation Challenges

### Challenge 1: Scoring Engine Complexity

The scoring system has many overlapping rules:
- Runs must be detected (consecutive sequences)
- 7s and 11s have special values outside the 7-11 run
- Wilds substitute but score 0
- Partial runs don't count (cards score individually)
- Action cards left in hand are -10

**Mitigation:** Build scoring engine first with comprehensive tests.

### Challenge 2: Action Card Resolution

Ambiguities from playtest notes:
- When exactly do action cards trigger?
- Can you Steal a Wild card?
- Does Boom give two full turns or two draws?

**Mitigation:** Make definitive rules decisions, document in game.

### Challenge 3: CPU Decision Making

CPU needs to make reasonable decisions:
- Which card to draw (pile vs discard)?
- Which slot to replace?
- When to flip vs replace?

**Mitigation:** Start with randomized valid moves, improve later.

### Challenge 4: Card Animations

Smooth UX requires:
- Card flip animations
- Draw/discard animations
- Steal card movement
- Turn transition indicators

**Mitigation:** Use CSS transitions initially, enhance with Framer Motion later.

---

## 7. Tech Stack Decision

| Layer | Choice | Rationale |
|-------|--------|-----------|
| Framework | React 19 + TypeScript | User experience, reference projects |
| Build | Vite | Fast DX, modern tooling |
| Styling | Tailwind CSS | Rapid UI development, consistent with refs |
| State | Zustand | Simple, no boilerplate, perfect for game state |
| Validation | Zod | Type-safe runtime validation |
| Testing | Vitest + Playwright | Unit for logic, e2e for flows |
| Deployment | Vercel | Free, instant deploys, good DX |

---

## 8. File Structure

```
7-2-11/
├── docs/
│   ├── ANALYSIS.md          # This file
│   ├── ROADMAP.md           # Task tracking
│   └── [original docs]      # Game specs
├── src/
│   ├── components/
│   │   ├── Board/           # Main game area
│   │   ├── PlayerHand/      # 5-card display
│   │   ├── Card/            # Individual card
│   │   ├── ActionCards/     # Special card effects
│   │   ├── Scoring/         # Score display
│   │   ├── Setup/           # Game setup screen
│   │   └── ui/              # Shared components
│   ├── store/
│   │   └── gameStore.ts     # Zustand store
│   ├── lib/
│   │   ├── types.ts         # TypeScript types
│   │   ├── deck.ts          # Deck initialization
│   │   ├── scoring.ts       # Scoring logic
│   │   ├── validation.ts    # Move validation
│   │   ├── cpu.ts           # AI logic
│   │   └── constants.ts     # Game constants
│   ├── hooks/
│   │   ├── useGameEngine.ts # Game orchestration
│   │   └── useScoring.ts    # Score calculation
│   ├── pages/
│   │   ├── Setup.tsx        # Setup screen
│   │   ├── Game.tsx         # Main game
│   │   └── Results.tsx      # End game results
│   ├── App.tsx
│   └── main.tsx
├── tests/
│   ├── unit/
│   │   ├── scoring.test.ts
│   │   ├── deck.test.ts
│   │   └── cpu.test.ts
│   └── e2e/
│       └── game-flow.spec.ts
├── public/
│   └── [card assets]
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

---

## 9. Open Questions for Implementation

1. **Card Visuals**: Use simple colored cards with numbers, or design card faces?
2. **CPU Difficulty**: Single difficulty or selectable (Easy/Medium/Hard)?
3. **Persistence**: Save game state to localStorage for resume?
4. **Sound Effects**: Include audio feedback for actions?
5. **Mobile-First**: Prioritize mobile layout or desktop?

---

## 10. Success Metrics for MVP

- [ ] Complete game loop works (setup → play → score → next round)
- [ ] All card types function correctly
- [ ] Scoring matches documented rules
- [ ] CPU makes valid moves
- [ ] Game is playable and understandable
- [ ] No critical bugs in 10 consecutive games

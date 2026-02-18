# 7-2-11 Development Roadmap

> Last Updated: December 2024
> Status: **Phase 1 - Foundation (In Progress)**

---

## Overview

This roadmap tracks development progress for the 7-2-11 card game MVP. Each phase builds on the previous, with clear deliverables and acceptance criteria.

---

## Phase 1: Foundation (Current)

### 1.1 Project Setup
| Task | Status | Notes |
|------|--------|-------|
| Initialize React + Vite + TypeScript | ✅ Completed | React 19, Vite 7, TS 5.9 |
| Configure Tailwind CSS | ✅ Completed | Custom game colors added |
| Set up Zustand store | ✅ Completed | Full game state management |
| Configure Vitest | ✅ Completed | Setup file ready |
| Create folder structure | ✅ Completed | components, lib, store, pages, hooks |
| Add ESLint + Prettier | ⬜ Pending | Optional for MVP |

### 1.2 Core Types & Constants
| Task | Status | Notes |
|------|--------|-------|
| Define Card types (Number, Wild, Action) | ✅ Completed | src/lib/types.ts |
| Define Player type | ✅ Completed | With 5 slots, cumulative score |
| Define GameState type | ✅ Completed | Full game state interface |
| Define game constants (values, points) | ✅ Completed | src/lib/constants.ts |
| Add Zod schemas for validation | ⬜ Pending | Future enhancement |

### 1.3 Deck Logic
| Task | Status | Notes |
|------|--------|-------|
| Create deck initialization function | ✅ Completed | 120 cards total |
| Implement Fisher-Yates shuffle | ✅ Completed | src/lib/deck.ts |
| Deal cards to players | ✅ Completed | In gameStore |
| Draw card function | ✅ Completed | From pile or discard |
| Discard card function | ✅ Completed | |
| Unit tests for deck operations | ⬜ Pending | |

---

## Phase 2: Scoring Engine

### 2.1 Run Detection
| Task | Status | Notes |
|------|--------|-------|
| Detect 5-card sequences | ⬜ Pending | |
| Handle Wild card substitution | ⬜ Pending | |
| Identify run type (2-6, 7-11, other) | ⬜ Pending | |
| Unit tests for run detection | ⬜ Pending | Edge cases critical |

### 2.2 Score Calculation
| Task | Status | Notes |
|------|--------|-------|
| Calculate complete run bonuses | ⬜ Pending | 20/45/10 points |
| Calculate 7s bonus (+14) | ⬜ Pending | Only outside 7-11 run |
| Calculate 11s penalty (-22) | ⬜ Pending | Only outside 7-11 run |
| Calculate non-run card penalties | ⬜ Pending | -face value |
| Calculate action card penalties | ⬜ Pending | -10 each |
| Wild card scoring (0) | ⬜ Pending | |
| Unit tests for all scoring scenarios | ⬜ Pending | High priority |

### 2.3 Score Integration
| Task | Status | Notes |
|------|--------|-------|
| Round score calculation | ⬜ Pending | |
| Cumulative score tracking | ⬜ Pending | |
| Long game doubled scoring (rounds 8-11) | ⬜ Pending | Future enhancement |

---

## Phase 3: Game State Management

### 3.1 Zustand Store
| Task | Status | Notes |
|------|--------|-------|
| Create game store | ✅ Completed | src/store/gameStore.ts |
| Player management actions | ✅ Completed | Create, deal cards |
| Turn management actions | ✅ Completed | endTurn, skipPlayer, reverseDirection |
| Round management actions | ✅ Completed | checkRoundEnd, startNextRound |
| Game phase transitions | ✅ Completed | setup → playing → roundEnd → gameEnd |

### 3.2 Turn Logic
| Task | Status | Notes |
|------|--------|-------|
| Draw card action | ✅ Completed | From pile or discard |
| Replace face-up card | ✅ Completed | |
| Replace face-down card (blind) | ✅ Completed | |
| Discard + flip action | ✅ Completed | |
| Turn advancement | ✅ Completed | Handle skips |
| Direction tracking | ✅ Completed | For Back card |

### 3.3 Action Cards
| Task | Status | Notes |
|------|--------|-------|
| Jump card logic | ✅ Completed | Skip next player |
| Back card logic | ✅ Completed | Reverse direction |
| Steal card logic | 🟡 In Progress | Needs UI for selection |
| Boom card logic | ✅ Completed | Skip all, go again |
| Action card immediate execution | ✅ Completed | Trigger on draw |

### 3.4 Round/Game Flow
| Task | Status | Notes |
|------|--------|-------|
| Detect round end condition | ✅ Completed | Any player all face-up |
| Final turn logic | ✅ Completed | Others get one more turn |
| Round transition | ✅ Completed | Score → reset → deal |
| Game end detection | ✅ Completed | After 7 rounds |
| Winner determination | ✅ Completed | Highest cumulative score |

---

## Phase 4: CPU Opponent

### 4.1 Basic AI
| Task | Status | Notes |
|------|--------|-------|
| Valid move generation | ✅ Completed | Basic implementation |
| Random move selection | ✅ Completed | Baseline AI |
| Draw decision (pile vs discard) | ✅ Completed | Currently always draws from pile |
| Replace decision | ✅ Completed | Replaces random face-down |
| CPU turn execution | ✅ Completed | With delay animations |

### 4.2 Smarter AI (Enhancement)
| Task | Status | Notes |
|------|--------|-------|
| Evaluate card value | ⬜ Pending | Prefer 7s, avoid 11s |
| Run potential detection | ⬜ Pending | Work toward sequences |
| Opponent awareness | ⬜ Pending | Block their runs |
| Difficulty levels | ⬜ Pending | Easy/Medium/Hard |

---

## Phase 5: UI Components

### 5.1 Core Components
| Task | Status | Notes |
|------|--------|-------|
| Card component | ✅ Completed | Face-up/down states, sizes |
| Card flip animation | 🟡 Partial | CSS ready, needs refinement |
| PlayerHand component | ✅ Completed | 5-card row with indicators |
| Draw pile component | ✅ Completed | Click to draw |
| Discard pile component | ✅ Completed | Shows top card |

### 5.2 Game Board
| Task | Status | Notes |
|------|--------|-------|
| Board layout | ✅ Completed | CPU hands + human hand |
| Current turn indicator | ✅ Completed | Highlighted player |
| Direction indicator | ✅ Completed | Arrow showing direction |
| Action feedback | ✅ Completed | Message display |

### 5.3 Setup Screen
| Task | Status | Notes |
|------|--------|-------|
| Player name input | ✅ Completed | |
| CPU count selector (1-3) | ✅ Completed | |
| Game mode selector | ✅ Completed | Short game only for MVP |
| Start game button | ✅ Completed | |

### 5.4 Scoring Display
| Task | Status | Notes |
|------|--------|-------|
| Round end overlay | ✅ Completed | Modal with player scores |
| Score breakdown per player | ⬜ Pending | Needs scoring engine |
| Cumulative scoreboard | ✅ Completed | |
| Continue/Next round button | ✅ Completed | |

### 5.5 Results Screen
| Task | Status | Notes |
|------|--------|-------|
| Final standings | ✅ Completed | Sorted by score |
| Winner announcement | ✅ Completed | |
| Play again button | ✅ Completed | |
| Game statistics | ⬜ Pending | Optional |

---

## Phase 6: Polish & Testing

### 6.1 UX Improvements
| Task | Status | Notes |
|------|--------|-------|
| Loading states | ⬜ Pending | |
| Error handling UI | ⬜ Pending | |
| Rules reference modal | ⬜ Pending | In-game help |
| Keyboard shortcuts | ⬜ Pending | Optional |
| Mobile responsiveness | 🟡 Partial | Basic responsive layout |

### 6.2 Animations
| Task | Status | Notes |
|------|--------|-------|
| Card draw animation | ⬜ Pending | |
| Card discard animation | ⬜ Pending | |
| Steal card animation | ⬜ Pending | Card moves between players |
| Turn transition animation | ⬜ Pending | |
| Score reveal animation | ⬜ Pending | |

### 6.3 Testing
| Task | Status | Notes |
|------|--------|-------|
| Unit tests: deck operations | ⬜ Pending | |
| Unit tests: scoring engine | ⬜ Pending | Critical |
| Unit tests: turn validation | ⬜ Pending | |
| Unit tests: CPU logic | ⬜ Pending | |
| E2E: complete game flow | ⬜ Pending | |
| E2E: all action cards | ⬜ Pending | |
| Manual playtesting | ⬜ Pending | 10 games minimum |

### 6.4 Deployment
| Task | Status | Notes |
|------|--------|-------|
| Configure Vercel | ⬜ Pending | |
| Set up CI/CD | ⬜ Pending | Run tests on PR |
| Production build optimization | ⬜ Pending | |
| Deploy MVP | ⬜ Pending | |

---

## Future Enhancements (Post-MVP)

### Online Multiplayer
- [ ] Backend API (Python/FastAPI)
- [ ] WebSocket for real-time play
- [ ] User authentication
- [ ] Matchmaking system
- [ ] Friend invites

### Extended Features
- [ ] Long game mode (11 rounds)
- [ ] 5-8 player support
- [ ] Statistics tracking
- [ ] Achievements
- [ ] Sound effects
- [ ] Card themes/skins
- [ ] Leaderboards

### Mobile App
- [ ] React Native port
- [ ] iOS App Store
- [ ] Google Play Store

---

## Progress Summary

| Phase | Progress | Status |
|-------|----------|--------|
| Phase 1: Foundation | 11/12 | 🟢 Nearly Complete |
| Phase 2: Scoring Engine | 0/11 | 🔴 Not Started |
| Phase 3: Game State | 16/17 | 🟢 Nearly Complete |
| Phase 4: CPU Opponent | 5/9 | 🟡 In Progress |
| Phase 5: UI Components | 14/17 | 🟢 Nearly Complete |
| Phase 6: Polish & Testing | 1/16 | 🔴 Not Started |

**Overall MVP Progress: ~47/82 tasks (~57%)**

---

## Next Priority Tasks

1. **Scoring Engine** - Critical for playable game
   - Implement run detection algorithm
   - Calculate all scoring scenarios
   - Add unit tests

2. **Steal Card UI** - Complete action cards
   - Modal to select opponent's face-up card

3. **Manual Testing** - Validate gameplay
   - Play through multiple rounds
   - Test all action cards
   - Verify round end logic

---

## Legend

| Symbol | Meaning |
|--------|---------|
| ⬜ | Pending |
| 🟡 | In Progress |
| ✅ | Completed |
| ⏸️ | Blocked |
| ❌ | Cancelled |

---

## Notes

- Priority: Get scoring engine working to enable real gameplay
- CPU AI is functional but basic (random valid moves)
- Mobile layout needs testing/refinement
- Steal card needs UI implementation

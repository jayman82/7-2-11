# 7-2-11: The Card Game of Runs — Playtest Analysis

## Game Overview

**7-2-11** is a card game for 2-8 players focused on building sequential runs of 5 cards. Players manage hidden and revealed cards, attempting to complete scoring runs while navigating special action cards.

### Deck Composition
- Ten cards each of face values 2-11
- Four Wild cards (can be any number)
- Four Jump cards (skip a player's turn)
- Four Back cards (reverse play direction)
- Four Steal cards (take an opponent's shown card)
- Four Boom cards (skip all opponents, draw again)

### Core Mechanics
- 5 cards dealt face-down per player
- Players flip one card to start
- Draw from deck or discard pile each turn
- Replace shown or hidden cards (can't peek at hidden before replacing)
- Round ends when any player reveals all 5 cards
- Other players get one final turn, then flip remaining hidden cards

### Scoring Runs
| Run | Points |
|-----|--------|
| 2-3-4-5-6 | 20 pts |
| 7-8-9-10-11 | 45 pts |
| Any other 5-card consecutive run | 10 pts |

### Special Scoring Rules
- **Sevens** (not in 7-11 run): +14 points (double face value)
- **Elevens** (not in 7-11 run): -22 points (negative double face value)
- **Partial runs (2-4 cards)**: No score, unless containing 7 or 11
- **Non-run cards**: Negative face value (except 7s and 11s)
- **Wild cards**: No value (only prevent negatives)
- **Action cards in final row**: -10 points each

### Game Length
- **Short game**: 7 rounds
- **Long game**: 11 rounds (rounds 8-11 have doubled scoring)

---

## Playtest Analysis

### Strengths Identified

1. **Risk/Reward Tension**: The 7 (+14) vs 11 (-22) dynamic creates interesting decisions
2. **Hidden Information**: Face-down cards add gambling/push-your-luck elements
3. **Player Interaction**: Action cards (Steal, Jump, Back, Boom) create engagement
4. **Escalating Stakes**: Doubled scoring in rounds 8-11 raises tension in long games
5. **Strategic Depth**: Deciding when to end the round vs. improve your hand

---

## Rules Ambiguities Requiring Clarification

### 1. Special Card Timing & Activation
**Issue**: Rules describe what Jump, Back, Steal, and Boom cards do, but not when/how they're played.

**Questions**:
- Are they played from hand on your turn instead of drawing?
- Played immediately when drawn?
- Playable at any time, even out of turn?
- Must they be discarded to activate, or placed in row?
- Can shown special cards in your row be activated?

**Recommendation**: Add a "Playing Special Cards" section specifying:
- When each card type can be played
- Whether it uses your turn action
- Where the card goes after use (discard pile?)

---

### 2. Wild Card Functionality
**Issue**: Scoring section states Wilds "have no value, since they can be paired with any other number to create a minimum run of two cards."

**Questions**:
- Can a Wild complete a full 5-card run for bonus points (10/20/45)?
- Or do Wilds only help avoid negative scoring without contributing to bonuses?
- Example: If I have 2-3-Wild-5-6, is this a valid 20-point run?

**Recommendation**: Clarify whether Wilds:
- A) Fully substitute for any number (completing bonus runs)
- B) Only neutralize negative scoring (no bonus contribution)

---

### 3. Partial Runs with 7s and 11s
**Issue**: Rules state partial runs (2-4 consecutive cards) score nothing "unless the run includes the card values of seven or eleven."

**Questions**:
- What is the actual score when a partial run contains 7 or 11?
- Example: 6-7-8 (3-card run with 7) — Does the 7 score +14? Does the whole partial run score something?
- Does an 11 in a partial run still count as -22, or is it neutralized?

**Recommendation**: Provide explicit scoring examples for partial runs containing 7s and 11s.

---

### 4. Steal Card Mechanics
**Questions**:
- What if the targeted opponent has no shown cards yet?
- Where does the stolen card go — into my hand, or directly into my row?
- If into my row, which card does it replace?
- Can I steal a Wild or special card?

**Recommendation**: Add detailed Steal card procedure.

---

### 5. Boom Card Clarification
**Issue**: "Jump all opposing players and draw again"

**Questions**:
- Does this mean taking two consecutive full turns?
- Or just drawing twice in one turn?
- Does the second draw follow normal rules (can replace/discard)?

---

### 6. Deck Reshuffling
**Issue**: With 7-11 rounds and 2-8 players, deck exhaustion is likely.

**Questions**:
- When draw pile is empty, reshuffle discard pile?
- What happens to the current top discard card during reshuffle?

---

### 7. Card Positioning & Rearrangement
**Issue**: Rules mention rearranging shown cards "without penalty."

**Questions**:
- Does the physical order/position of your 5 cards matter for run validity?
- Or does your row just need to *contain* a valid sequence regardless of arrangement?
- Can you rearrange at any time, or only on your turn?

---

### 8. Turn Order
**Questions**:
- What determines starting player and initial direction?
- Does direction persist across rounds?

---

## Simulated Playthrough (3 Players)

### Setup
Players A, B, C each receive 5 face-down cards. Each flips one:
- **Player A reveals**: 7 (safe +14 if no run)
- **Player B reveals**: 4
- **Player C reveals**: Steal (-10 liability if stuck)

### Turn 1 — Player A
- Draws from deck → **8**
- Places next to 7 (building toward 7-8-9-10-11)
- Replaces hidden card → unknown value goes to discard

*Question encountered: Can A choose which hidden card position to replace?*

### Turn 2 — Player B
- Draws → **Boom**
- *Unclear: Can B play Boom immediately? Must it go in row (-10)?*

### Turn 3 — Player C
- Has Steal showing (-10 liability)
- Draws → **3**
- Places 3, discards Steal

*Question encountered: Could C have USED the Steal before replacing it?*

---

## Balance Considerations

### Run Difficulty vs. Reward
| Run | Points | Cards Available | Probability Assessment |
|-----|--------|-----------------|------------------------|
| 2-3-4-5-6 | 20 | 10 each (50 cards) | Moderate |
| 7-8-9-10-11 | 45 | 10 each (50 cards) | Moderate |
| Other 5-sequence | 10 | 10 each | Moderate |

**Observation**: The 45-point run (7-11) and 20-point run (2-6) appear equally difficult to complete, but 7-11 rewards 2.25x more. This may be intentional due to the 11's -22 risk if the run fails.

### Action Card Impact
- With 16 action cards in deck, players will encounter them frequently
- -10 penalty for stuck action cards is significant
- Steal card could be very powerful or situationally useless

---

## Recommended Rule Additions

1. **Special Card Section**: Dedicated rules for playing each action card type
2. **Scoring Examples**: Visual examples of completed/partial hands with point
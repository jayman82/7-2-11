import type { Player, PlayerSlot } from '@/lib/types'
import Card from '@/components/Card/Card'
import { isNumberCard } from '@/lib/deck'

interface PlayerHandProps {
  player: Player
  isCurrentPlayer: boolean
  isHumanPlayer: boolean
  onCardClick?: (slotIndex: number) => void
  selectedSlot?: number | null
  sortCards?: boolean
  highlightFaceUp?: boolean
}

// Get card value for sorting (lower is better in 7-2-11)
function getCardSortValue(slot: PlayerSlot): number {
  if (!slot.card) return 999 // Empty slots at end
  if (!slot.faceUp) return 998 // Face-down cards near end

  const card = slot.card
  if (isNumberCard(card)) {
    // 7 is best (0), then lower numbers, then higher numbers
    if (card.value === 7) return 0
    if (card.value < 7) return 7 - card.value // 6->1, 5->2, etc.
    return card.value // 8->8, 9->9, etc.
  }

  // Action cards - wild is valuable, others less so
  switch (card.type) {
    case 'wild': return 1 // Wild is very good
    default: return 500 // Other action cards
  }
}

export default function PlayerHand({
  player,
  isCurrentPlayer,
  isHumanPlayer,
  onCardClick,
  selectedSlot,
  sortCards = false,
  highlightFaceUp = false,
}: PlayerHandProps) {
  const faceUpCount = player.slots.filter((s) => s.faceUp).length
  const canInteract = isCurrentPlayer && isHumanPlayer && onCardClick

  // Create indexed slots for sorting while preserving original indices
  const indexedSlots = player.slots.map((slot, index) => ({ slot, originalIndex: index }))

  // Sort if requested (only for display - preserves original indices for clicks)
  const displaySlots = sortCards
    ? [...indexedSlots].sort((a, b) => getCardSortValue(a.slot) - getCardSortValue(b.slot))
    : indexedSlots

  return (
    <div
      className={`p-4 rounded-2xl transition-all ${
        isCurrentPlayer
          ? isHumanPlayer
            ? 'bg-gradient-to-b from-blue-900/40 to-blue-950/40 border-2 border-blue-500/50 shadow-lg shadow-blue-500/10'
            : 'bg-gradient-to-b from-amber-900/30 to-amber-950/30 border-2 border-amber-500/50 shadow-lg shadow-amber-500/10'
          : 'bg-slate-800/30 border border-slate-700/50'
      }`}
    >
      {/* Player Info Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              isHumanPlayer
                ? 'bg-gradient-to-br from-blue-500 to-blue-700 text-white'
                : 'bg-gradient-to-br from-slate-600 to-slate-800 text-slate-300'
            }`}
          >
            {player.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-white text-sm">{player.name}</span>
              {isHumanPlayer && (
                <span className="text-[10px] bg-blue-500/30 text-blue-300 px-1.5 py-0.5 rounded-full font-medium">
                  YOU
                </span>
              )}
            </div>
            {isCurrentPlayer && (
              <span
                className={`text-[10px] font-medium ${
                  isHumanPlayer ? 'text-blue-400' : 'text-amber-400'
                } animate-pulse`}
              >
                {isHumanPlayer ? (canInteract ? 'Select a card' : 'Draw first!') : 'Thinking...'}
              </span>
            )}
          </div>
        </div>

        {/* Score */}
        <div className="text-right">
          <div className="text-base font-bold text-white">{player.cumulativeScore}</div>
          <div className="text-[9px] text-slate-400 uppercase tracking-wide">Points</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-3">
        <div className="flex items-center justify-between text-[9px] text-slate-500 mb-1">
          <span>Revealed</span>
          <span>{faceUpCount}/5</span>
        </div>
        <div className="h-1 bg-slate-700/50 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              faceUpCount === 5
                ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                : 'bg-gradient-to-r from-blue-500 to-indigo-500'
            }`}
            style={{ width: `${(faceUpCount / 5) * 100}%` }}
          />
        </div>
      </div>

      {/* Cards */}
      <div className={`flex gap-1.5 justify-center ${isHumanPlayer ? 'gap-2' : 'gap-1'}`}>
        {displaySlots.map(({ slot, originalIndex }) => {
          const isStealTarget = highlightFaceUp && slot.faceUp && !!slot.card && !isHumanPlayer
          const canClickCard = canInteract || isStealTarget

          return (
            <div
              key={originalIndex}
              className={`transition-transform ${
                canClickCard ? 'hover:-translate-y-2 cursor-pointer' : ''
              } ${isStealTarget ? 'animate-pulse' : ''}`}
            >
              <Card
                card={slot.card}
                faceUp={slot.faceUp}
                onClick={canClickCard ? () => onCardClick?.(originalIndex) : undefined}
                disabled={!canClickCard}
                selected={selectedSlot === originalIndex}
                highlighted={isStealTarget}
                size={isHumanPlayer ? 'lg' : 'sm'}
              />
            </div>
          )
        })}
      </div>

      {/* Hint for human player during their turn */}
      {isHumanPlayer && isCurrentPlayer && !canInteract && (
        <p className="text-center text-[10px] text-slate-500 mt-2">
          Draw a card first, then select a card to replace
        </p>
      )}
    </div>
  )
}

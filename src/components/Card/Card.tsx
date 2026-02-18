import type { Card as CardType } from '@/lib/types'
import { isNumberCard } from '@/lib/deck'

interface CardProps {
  card: CardType | null
  faceUp: boolean
  onClick?: () => void
  disabled?: boolean
  selected?: boolean
  highlighted?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const sizeClasses = {
  sm: 'w-12 h-16 text-base',
  md: 'w-16 h-24 text-lg',
  lg: 'w-20 h-28 text-xl',
}

// Card styling based on type
function getCardStyle(card: CardType) {
  if (isNumberCard(card)) {
    const value = card.value
    // Color gradient based on value
    if (value <= 4) {
      return 'bg-gradient-to-br from-emerald-400 to-emerald-600 text-white'
    } else if (value <= 6) {
      return 'bg-gradient-to-br from-sky-400 to-sky-600 text-white'
    } else if (value === 7) {
      return 'bg-gradient-to-br from-amber-300 to-amber-500 text-amber-900 ring-2 ring-amber-300'
    } else if (value <= 10) {
      return 'bg-gradient-to-br from-violet-400 to-violet-600 text-white'
    } else {
      // 11
      return 'bg-gradient-to-br from-rose-400 to-rose-600 text-white ring-2 ring-rose-300'
    }
  }

  switch (card.type) {
    case 'wild':
      return 'bg-gradient-to-br from-fuchsia-500 via-purple-500 to-indigo-500 text-white'
    case 'jump':
      return 'bg-gradient-to-br from-yellow-400 to-orange-500 text-yellow-900'
    case 'back':
      return 'bg-gradient-to-br from-cyan-400 to-blue-600 text-white'
    case 'steal':
      return 'bg-gradient-to-br from-red-500 to-rose-700 text-white'
    case 'boom':
      return 'bg-gradient-to-br from-orange-500 to-red-600 text-white'
    default:
      return 'bg-slate-600 text-white'
  }
}

function getCardLabel(card: CardType) {
  if (isNumberCard(card)) {
    return card.value.toString()
  }
  switch (card.type) {
    case 'wild':
      return '★'
    case 'jump':
      return '⏭'
    case 'back':
      return '↩'
    case 'steal':
      return '🫳'
    case 'boom':
      return '💥'
    default:
      return '?'
  }
}

function getCardSubLabel(card: CardType) {
  if (isNumberCard(card)) {
    return null
  }
  switch (card.type) {
    case 'wild':
      return 'WILD'
    case 'jump':
      return 'SKIP'
    case 'back':
      return 'BACK'
    case 'steal':
      return 'STEAL'
    case 'boom':
      return 'BOOM'
    default:
      return null
  }
}

export default function Card({
  card,
  faceUp,
  onClick,
  disabled = false,
  selected = false,
  highlighted = false,
  size = 'md',
}: CardProps) {
  if (!card) {
    // Empty slot
    return (
      <div
        className={`${sizeClasses[size]} rounded-xl border-2 border-dashed border-slate-600/30 bg-slate-800/10 flex items-center justify-center`}
      >
        <span className="text-slate-700 text-[10px]">Empty</span>
      </div>
    )
  }

  const handleClick = () => {
    if (!disabled && onClick) {
      onClick()
    }
  }

  // Face down card
  if (!faceUp) {
    return (
      <div
        onClick={handleClick}
        className={`${sizeClasses[size]} rounded-xl bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 border-2 border-slate-500/50 flex items-center justify-center transition-all shadow-lg relative ${
          disabled
            ? 'opacity-70'
            : 'hover:border-blue-400 hover:scale-105 hover:shadow-blue-500/20 hover:shadow-xl cursor-pointer'
        } ${selected ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-slate-900' : ''} ${
          highlighted ? 'ring-2 ring-yellow-400 animate-pulse' : ''
        }`}
      >
        {/* Card back pattern */}
        <div className="absolute inset-1.5 rounded-lg border border-slate-600/30 flex items-center justify-center">
          <div className="text-2xl text-slate-600/50 font-bold">?</div>
        </div>
      </div>
    )
  }

  // Face up card
  const cardStyle = getCardStyle(card)
  const label = getCardLabel(card)
  const subLabel = getCardSubLabel(card)

  return (
    <div
      onClick={handleClick}
      className={`${sizeClasses[size]} rounded-xl border-2 border-white/20 flex flex-col items-center justify-center font-bold transition-all shadow-lg relative overflow-hidden ${cardStyle} ${
        disabled
          ? ''
          : 'hover:scale-105 cursor-pointer hover:shadow-xl hover:border-white/40'
      } ${selected ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-slate-900 scale-105' : ''} ${
        highlighted ? 'ring-2 ring-yellow-400 animate-pulse' : ''
      }`}
    >
      {/* Shine effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />

      {/* Corner values for number cards */}
      {isNumberCard(card) && (
        <>
          <span className="absolute top-0.5 left-1.5 text-[10px] font-bold opacity-80">{card.value}</span>
          <span className="absolute bottom-0.5 right-1.5 text-[10px] font-bold opacity-80 rotate-180">{card.value}</span>
        </>
      )}

      {/* Main label */}
      <span className="text-2xl drop-shadow-md">{label}</span>

      {/* Sub label for action cards */}
      {subLabel && (
        <span className="text-[8px] font-bold tracking-wider mt-0.5 opacity-90">{subLabel}</span>
      )}
    </div>
  )
}

import { useEffect, useState } from 'react'
import type { ActionCard } from '@/lib/types'

interface ActionCardEffectProps {
  card: ActionCard | null
  onComplete: () => void
  playerName?: string
}

const effectConfig = {
  jump: {
    icon: '⏭',
    title: 'SKIP!',
    description: 'Next player loses their turn',
    gradient: 'from-yellow-500 to-orange-600',
    bgGlow: 'bg-yellow-500/30',
  },
  back: {
    icon: '↩',
    title: 'REVERSE!',
    description: 'Play direction reversed',
    gradient: 'from-cyan-400 to-blue-600',
    bgGlow: 'bg-cyan-500/30',
  },
  steal: {
    icon: '🫳',
    title: 'STEAL!',
    description: 'Take an opponent\'s face-up card',
    gradient: 'from-red-500 to-rose-700',
    bgGlow: 'bg-red-500/30',
  },
  boom: {
    icon: '💥',
    title: 'BOOM!',
    description: 'All opponents skipped - go again!',
    gradient: 'from-orange-500 to-red-600',
    bgGlow: 'bg-orange-500/30',
  },
  wild: {
    icon: '★',
    title: 'WILD!',
    description: 'Can be any number value',
    gradient: 'from-fuchsia-500 to-purple-600',
    bgGlow: 'bg-purple-500/30',
  },
}

export default function ActionCardEffect({ card, onComplete, playerName }: ActionCardEffectProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    if (card) {
      setIsVisible(true)
      setIsExiting(false)

      // Start exit animation after display time
      const exitTimer = setTimeout(() => {
        setIsExiting(true)
      }, 1500)

      // Complete and hide after exit animation
      const completeTimer = setTimeout(() => {
        setIsVisible(false)
        onComplete()
      }, 2000)

      return () => {
        clearTimeout(exitTimer)
        clearTimeout(completeTimer)
      }
    }
  }, [card, onComplete])

  if (!card || !isVisible) return null

  const config = effectConfig[card.type]
  if (!config) return null

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center pointer-events-none transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-100'}`}>
      {/* Background overlay */}
      <div className={`absolute inset-0 ${config.bgGlow} animate-pulse`} />

      {/* Main effect card */}
      <div className={`relative transform transition-all duration-300 ${isExiting ? 'scale-75 opacity-0' : 'scale-100 opacity-100'}`}>
        {/* Glow effect */}
        <div className={`absolute -inset-8 bg-gradient-to-r ${config.gradient} rounded-3xl blur-2xl opacity-50 animate-pulse`} />

        {/* Card content */}
        <div className={`relative bg-gradient-to-br ${config.gradient} rounded-2xl p-8 shadow-2xl border-2 border-white/30`}>
          {/* Icon */}
          <div className="text-7xl text-center mb-4 animate-bounce">
            {config.icon}
          </div>

          {/* Title */}
          <h2 className="text-4xl font-black text-white text-center mb-2 drop-shadow-lg">
            {config.title}
          </h2>

          {/* Description */}
          <p className="text-white/90 text-center text-lg font-medium max-w-xs">
            {config.description}
          </p>

          {/* Player name */}
          {playerName && (
            <p className="text-white/70 text-center text-sm mt-3 font-medium">
              Played by {playerName}
            </p>
          )}
        </div>

        {/* Particle effects */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-3 h-3 rounded-full bg-white/60 animate-ping`}
              style={{
                left: `${10 + (i * 12)}%`,
                top: `${20 + (i % 3) * 30}%`,
                animationDelay: `${i * 0.1}s`,
                animationDuration: '1s',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

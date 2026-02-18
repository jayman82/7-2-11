import { useState, useEffect, useCallback, useRef } from 'react'
import { useGameStore } from '@/store/gameStore'
import PlayerHand from '@/components/PlayerHand/PlayerHand'
import Card from '@/components/Card/Card'
import ActionCardEffect from '@/components/ActionCardEffect/ActionCardEffect'
import type { Card as CardType, ActionCard } from '@/lib/types'
import { isActionCard } from '@/lib/deck'
import { CPU_CONFIG } from '@/lib/constants'

type TurnPhase = 'draw' | 'play' | 'steal' | 'cpuThinking'

export default function Board() {
  const {
    players,
    currentPlayerIndex,
    drawPile,
    discardPile,
    playDirection,
    phase,
    pendingAction,
    drawFromPile,
    drawFromDiscard,
    replaceCard,
    discardCard,
    flipCard,
    endTurn,
    checkRoundEnd,
    executeActionCard,
    clearPendingAction,
  } = useGameStore()

  const [turnPhase, setTurnPhase] = useState<TurnPhase>('draw')
  const [drawnCard, setDrawnCard] = useState<CardType | null>(null)
  const [message, setMessage] = useState<string>('')
  const [activeEffect, setActiveEffect] = useState<{ card: ActionCard; playerName: string } | null>(null)

  const cpuTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const currentPlayer = players[currentPlayerIndex]
  const isHumanTurn = currentPlayer?.isHuman ?? false
  const isGamePlaying = phase === 'playing'

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (cpuTimeoutRef.current) {
        clearTimeout(cpuTimeoutRef.current)
      }
    }
  }, [])

  // Handle CPU turn
  const executeCPUTurn = useCallback(() => {
    if (!currentPlayer || currentPlayer.isHuman || !isGamePlaying) return

    setTurnPhase('cpuThinking')
    setMessage(`${currentPlayer.name} is thinking...`)

    const performCPUAction = () => {
      if (phase !== 'playing') return // Double check phase

      // CPU draws from pile
      const card = drawFromPile()
      if (!card) {
        setMessage('Draw pile empty!')
        endTurn()
        setTurnPhase('draw')
        return
      }

      // Handle action card - keep drawing until we get a non-action card
      if (isActionCard(card)) {
        // Show action card effect
        setActiveEffect({ card, playerName: currentPlayer.name })
        setMessage(`${currentPlayer.name} drew ${card.type.toUpperCase()}!`)

        // For steal, CPU picks a random opponent's face-up card
        if (card.type === 'steal') {
          const opponents = players.filter((_, i) => i !== currentPlayerIndex)
          const opponentsWithFaceUp = opponents.filter(p =>
            p.slots.some(s => s.faceUp && s.card)
          )

          if (opponentsWithFaceUp.length > 0) {
            const targetPlayer = opponentsWithFaceUp[Math.floor(Math.random() * opponentsWithFaceUp.length)]
            const targetPlayerIndex = players.findIndex(p => p.id === targetPlayer.id)
            const faceUpSlots = targetPlayer.slots
              .map((s, i) => ({ slot: s, index: i }))
              .filter(({ slot }) => slot.faceUp && slot.card)

            if (faceUpSlots.length > 0) {
              const targetSlot = faceUpSlots[Math.floor(Math.random() * faceUpSlots.length)]
              // Steal the card
              const stolenCard = targetPlayer.slots[targetSlot.index].card!
              // Replace with the action card (or just remove)
              replaceCard(targetPlayerIndex, targetSlot.index, card)
              // Give stolen card to CPU - find a face-down slot
              const cpuFaceDown = currentPlayer.slots.findIndex(s => !s.faceUp)
              if (cpuFaceDown !== -1) {
                replaceCard(currentPlayerIndex, cpuFaceDown, stolenCard)
              }
              setMessage(`${currentPlayer.name} stole a card!`)
            }
          } else {
            discardCard(card)
          }
        } else {
          executeActionCard(card, currentPlayerIndex)
        }

        // Draw again after action card (with extra delay for effect animation)
        cpuTimeoutRef.current = setTimeout(performCPUAction, CPU_CONFIG.animationDelayMs + 2000)
        return
      }

      // Normal card - find best slot to replace
      const slots = currentPlayer.slots
      const faceDownSlots = slots
        .map((slot, index) => ({ slot, index }))
        .filter(({ slot }) => !slot.faceUp)

      if (faceDownSlots.length > 0) {
        const targetSlot = faceDownSlots[Math.floor(Math.random() * faceDownSlots.length)]
        const oldCard = replaceCard(currentPlayerIndex, targetSlot.index, card)
        if (oldCard) {
          discardCard(oldCard)
        }
        setMessage(`${currentPlayer.name} replaced a card`)
      } else {
        discardCard(card)
        setMessage(`${currentPlayer.name} discarded`)
      }

      cpuTimeoutRef.current = setTimeout(() => {
        const roundEnded = checkRoundEnd()
        endTurn()
        setTurnPhase('draw')
        if (!roundEnded) {
          setMessage('')
        }
      }, CPU_CONFIG.animationDelayMs)
    }

    cpuTimeoutRef.current = setTimeout(performCPUAction, CPU_CONFIG.turnDelayMs)
  }, [currentPlayer, currentPlayerIndex, players, phase, isGamePlaying, drawFromPile, discardCard, replaceCard, executeActionCard, endTurn, checkRoundEnd])

  // Effect to handle CPU turns
  useEffect(() => {
    if (!isHumanTurn && turnPhase === 'draw' && isGamePlaying) {
      executeCPUTurn()
    }
  }, [isHumanTurn, turnPhase, currentPlayerIndex, isGamePlaying, executeCPUTurn])

  // Reset state on turn change
  useEffect(() => {
    if (isHumanTurn && isGamePlaying) {
      setTurnPhase('draw')
      setDrawnCard(null)
      setMessage('Your turn! Draw from the pile or discard')
    }
  }, [currentPlayerIndex, isHumanTurn, isGamePlaying])

  // Check for pending steal action
  useEffect(() => {
    if (pendingAction === 'steal' && isHumanTurn) {
      setTurnPhase('steal')
      setMessage('Select an opponent\'s face-up card to steal!')
    }
  }, [pendingAction, isHumanTurn])

  // Human player actions
  const handleDrawPile = () => {
    if (!isHumanTurn || turnPhase !== 'draw' || !isGamePlaying) return

    const card = drawFromPile()
    if (!card) {
      setMessage('Draw pile is empty!')
      return
    }

    // Handle action card
    if (isActionCard(card)) {
      // Show action card effect for all action cards
      setActiveEffect({ card, playerName: 'You' })

      if (card.type === 'steal') {
        setMessage(`You drew STEAL! Select an opponent's face-up card.`)
        setTurnPhase('steal')
        setDrawnCard(card)
        return
      }

      setMessage(`You drew ${card.type.toUpperCase()}! Effect activated.`)
      executeActionCard(card, currentPlayerIndex)
      // Player continues to draw
      return
    }

    setDrawnCard(card)
    setTurnPhase('play')
    setMessage('Select a card in your hand to replace, or click your drawn card to discard & flip')
  }

  const handleDrawDiscard = () => {
    if (!isHumanTurn || turnPhase !== 'draw' || !isGamePlaying) return
    if (discardPile.length === 0) {
      setMessage('Discard pile is empty!')
      return
    }

    const card = drawFromDiscard()
    if (!card) return

    setDrawnCard(card)
    setTurnPhase('play')
    setMessage('Select a card in your hand to replace')
  }

  const handleSlotClick = (slotIndex: number) => {
    if (!isHumanTurn || turnPhase !== 'play' || !drawnCard || !isGamePlaying) return

    const oldCard = replaceCard(currentPlayerIndex, slotIndex, drawnCard)
    if (oldCard) {
      discardCard(oldCard)
    }

    setDrawnCard(null)
    const roundEnded = checkRoundEnd()
    endTurn()
    setTurnPhase('draw')
    if (roundEnded) {
      setMessage('Round ended!')
    }
  }

  const handleDiscardDrawn = () => {
    if (!isHumanTurn || turnPhase !== 'play' || !drawnCard || !isGamePlaying) return

    const faceDownIndex = currentPlayer.slots.findIndex((slot) => !slot.faceUp)

    discardCard(drawnCard)
    if (faceDownIndex !== -1) {
      flipCard(currentPlayerIndex, faceDownIndex)
    }

    setDrawnCard(null)
    const roundEnded = checkRoundEnd()
    endTurn()
    setTurnPhase('draw')
    if (roundEnded) {
      setMessage('Round ended!')
    }
  }

  // Handle steal card selection
  const handleStealCard = (playerIndex: number, slotIndex: number) => {
    if (turnPhase !== 'steal' || !isGamePlaying) return

    const targetPlayer = players[playerIndex]
    const targetSlot = targetPlayer.slots[slotIndex]

    if (!targetSlot.faceUp || !targetSlot.card) {
      setMessage('You can only steal face-up cards!')
      return
    }

    const stolenCard = targetSlot.card

    // Remove the stolen card from opponent (replace with nothing or discard the steal card there)
    if (drawnCard) {
      replaceCard(playerIndex, slotIndex, drawnCard) // Put steal card in their slot
    }

    // Now the player needs to place the stolen card
    setDrawnCard(stolenCard)
    setTurnPhase('play')
    clearPendingAction()
    setMessage('Now place the stolen card in your hand!')
  }

  const cancelSteal = () => {
    if (drawnCard) {
      discardCard(drawnCard)
    }
    clearPendingAction()
    setDrawnCard(null)
    setTurnPhase('draw')
    setMessage('Steal cancelled. Draw again!')
  }

  const topDiscard = discardPile[0] || null
  const canDraw = isHumanTurn && turnPhase === 'draw' && isGamePlaying

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      {/* Message Banner */}
      <div
        className={`text-center py-3 px-6 rounded-xl font-medium transition-all ${
          turnPhase === 'steal'
            ? 'bg-gradient-to-r from-red-600/20 via-red-500/30 to-red-600/20 text-red-200 border border-red-500/30'
            : isHumanTurn
            ? 'bg-gradient-to-r from-blue-600/20 via-blue-500/30 to-blue-600/20 text-blue-200 border border-blue-500/30'
            : 'bg-slate-800/50 text-slate-400 border border-slate-700/50'
        }`}
      >
        {message || (isHumanTurn ? 'Your turn!' : 'Waiting...')}
      </div>

      {/* CPU Players */}
      <div className={`grid gap-4 ${
        players.filter(p => !p.isHuman).length === 1
          ? 'grid-cols-1 max-w-md mx-auto'
          : players.filter(p => !p.isHuman).length === 2
          ? 'grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto'
          : 'grid-cols-1 md:grid-cols-3'
      }`}>
        {players
          .filter((p) => !p.isHuman)
          .map((player) => {
            const playerIndex = players.findIndex(p => p.id === player.id)
            return (
              <PlayerHand
                key={player.id}
                player={player}
                isCurrentPlayer={players[currentPlayerIndex]?.id === player.id}
                isHumanPlayer={false}
                onCardClick={turnPhase === 'steal' ? (slotIndex) => handleStealCard(playerIndex, slotIndex) : undefined}
                highlightFaceUp={turnPhase === 'steal'}
              />
            )
          })}
      </div>

      {/* Central Play Area */}
      <div className="bg-gradient-to-b from-slate-800/30 to-slate-900/30 rounded-2xl p-6 border border-slate-700/50">
        <div className="flex justify-center items-center gap-12">
          {/* Draw Pile */}
          <div className="text-center">
            <p className="text-xs text-slate-400 mb-2 font-medium">
              Draw Pile
              <span className="ml-1.5 text-[10px] bg-slate-700 px-1.5 py-0.5 rounded-full">
                {drawPile.length}
              </span>
            </p>
            <button
              onClick={handleDrawPile}
              disabled={!canDraw}
              className={`w-20 h-28 rounded-xl bg-gradient-to-br from-indigo-900 via-slate-800 to-slate-900 border-2 flex items-center justify-center transition-all shadow-xl relative overflow-hidden ${
                canDraw
                  ? 'border-indigo-400/50 hover:border-indigo-400 hover:scale-105 hover:shadow-indigo-500/30 hover:shadow-2xl cursor-pointer'
                  : 'border-slate-600/50 opacity-60'
              }`}
            >
              <div className="absolute inset-2 rounded-lg border border-indigo-500/20" />
              <div className="absolute inset-4 rounded border border-indigo-500/10" />
              <span className="text-indigo-300 font-bold text-xs z-10">DRAW</span>
            </button>
          </div>

          {/* Direction Indicator */}
          <div className="flex flex-col items-center gap-2">
            <div className={`text-4xl transition-transform ${playDirection === 1 ? '' : 'scale-x-[-1]'}`}>
              <span className="text-slate-500">➤</span>
            </div>
            <span className="text-[10px] text-slate-500 uppercase tracking-wider">
              {playDirection === 1 ? 'Clockwise' : 'Counter'}
            </span>
          </div>

          {/* Discard Pile */}
          <div className="text-center">
            <p className="text-xs text-slate-400 mb-2 font-medium">
              Discard
              <span className="ml-1.5 text-[10px] bg-slate-700 px-1.5 py-0.5 rounded-full">
                {discardPile.length}
              </span>
            </p>
            {topDiscard ? (
              <div
                onClick={handleDrawDiscard}
                className={`inline-block transition-all ${
                  canDraw
                    ? 'cursor-pointer hover:scale-105 hover:shadow-2xl'
                    : 'opacity-70'
                }`}
              >
                <Card card={topDiscard} faceUp={true} size="lg" disabled={!canDraw} />
              </div>
            ) : (
              <div className="w-20 h-28 rounded-xl border-2 border-dashed border-slate-600/30 bg-slate-800/10 flex items-center justify-center">
                <span className="text-slate-700 text-[10px]">Empty</span>
              </div>
            )}
          </div>
        </div>

        {/* Drawn Card Display */}
        {drawnCard && turnPhase === 'play' && (
          <div className="mt-6 pt-6 border-t border-slate-700/50">
            <div className="flex flex-col items-center">
              <p className="text-sm text-amber-400 mb-3 font-medium animate-pulse">
                Your drawn card — Click to discard & flip a face-down card
              </p>
              <div
                onClick={handleDiscardDrawn}
                className="cursor-pointer hover:scale-110 transition-transform"
              >
                <Card card={drawnCard} faceUp={true} size="lg" highlighted />
              </div>
            </div>
          </div>
        )}

        {/* Steal Mode UI */}
        {turnPhase === 'steal' && (
          <div className="mt-6 pt-6 border-t border-red-700/50">
            <div className="flex flex-col items-center">
              <p className="text-sm text-red-400 mb-3 font-medium">
                Click on an opponent's face-up card to steal it!
              </p>
              <button
                onClick={cancelSteal}
                className="text-xs text-slate-400 hover:text-white px-3 py-1 rounded bg-slate-700 hover:bg-slate-600"
              >
                Cancel (discard steal card)
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Human Player */}
      <div className="mt-4">
        {players
          .filter((p) => p.isHuman)
          .map((player) => (
            <PlayerHand
              key={player.id}
              player={player}
              isCurrentPlayer={players[currentPlayerIndex]?.id === player.id}
              isHumanPlayer={true}
              onCardClick={turnPhase === 'play' ? handleSlotClick : undefined}
              sortCards={true}
            />
          ))}
      </div>

      {/* Action Card Effect Overlay */}
      <ActionCardEffect
        card={activeEffect?.card ?? null}
        playerName={activeEffect?.playerName}
        onComplete={() => setActiveEffect(null)}
      />
    </div>
  )
}

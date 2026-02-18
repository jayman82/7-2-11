import { useGameStore } from '@/store/gameStore'
import Board from '@/components/Board/Board'
import RoundEndOverlay from '@/components/Scoring/RoundEndOverlay'

export default function Game() {
  const phase = useGameStore((state) => state.phase)
  const currentRound = useGameStore((state) => state.currentRound)
  const totalRounds = useGameStore((state) => state.totalRounds)
  const resetGame = useGameStore((state) => state.resetGame)

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur-md border-b border-slate-700/50 px-4 py-3 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              7-2-11
            </h1>
            <button
              onClick={resetGame}
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors px-2 py-1 rounded hover:bg-slate-800"
            >
              ← Exit
            </button>
          </div>

          {/* Round indicator */}
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              {Array.from({ length: totalRounds }).map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i < currentRound
                      ? 'bg-green-500'
                      : i === currentRound - 1
                      ? 'bg-blue-500 scale-125'
                      : 'bg-slate-700'
                  }`}
                />
              ))}
            </div>
            <div className="text-slate-400 text-sm">
              Round{' '}
              <span className="text-white font-bold">{currentRound}</span>
              <span className="text-slate-600"> / {totalRounds}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Game Board */}
      <main className="flex-1 p-4 pb-8">
        <Board />
      </main>

      {/* Round End Overlay */}
      {phase === 'roundEnd' && <RoundEndOverlay />}
    </div>
  )
}

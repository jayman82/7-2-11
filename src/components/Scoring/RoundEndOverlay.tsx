import { useGameStore } from '@/store/gameStore'

export default function RoundEndOverlay() {
  const players = useGameStore((state) => state.players)
  const currentRound = useGameStore((state) => state.currentRound)
  const totalRounds = useGameStore((state) => state.totalRounds)
  const startNextRound = useGameStore((state) => state.startNextRound)

  // TODO: Implement proper scoring calculation
  // For now, just show a placeholder

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div className="bg-game-surface rounded-xl p-6 w-full max-w-lg shadow-2xl">
        <h2 className="text-2xl font-bold text-center text-white mb-4">
          Round {currentRound} Complete!
        </h2>

        {/* Player Scores */}
        <div className="space-y-3 mb-6">
          {players.map((player) => {
            // Placeholder score - TODO: calculate real scores
            const roundScore = 0

            return (
              <div
                key={player.id}
                className="flex items-center justify-between p-3 bg-slate-800 rounded-lg"
              >
                <div className="flex items-center gap-2">
                  <span className="text-white font-medium">{player.name}</span>
                  {player.isHuman && (
                    <span className="text-xs bg-blue-500/30 text-blue-300 px-2 py-0.5 rounded">
                      You
                    </span>
                  )}
                </div>
                <div className="text-right">
                  <span className="text-slate-400 text-sm">Round: </span>
                  <span className="text-white font-mono">{roundScore}</span>
                  <span className="text-slate-500 mx-2">|</span>
                  <span className="text-slate-400 text-sm">Total: </span>
                  <span className="text-white font-mono">{player.cumulativeScore}</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Cards reveal - show all hands */}
        <div className="bg-slate-800/50 rounded-lg p-4 mb-6">
          <p className="text-sm text-slate-400 text-center">
            Scoring calculation coming soon!
          </p>
        </div>

        {/* Next Round Button */}
        <button
          onClick={startNextRound}
          className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-colors"
        >
          {currentRound < totalRounds ? 'Next Round' : 'See Final Results'}
        </button>
      </div>
    </div>
  )
}

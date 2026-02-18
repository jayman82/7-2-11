import { useGameStore } from '@/store/gameStore'

export default function Results() {
  const players = useGameStore((state) => state.players)
  const resetGame = useGameStore((state) => state.resetGame)

  // Sort players by score (highest first)
  const sortedPlayers = [...players].sort(
    (a, b) => b.cumulativeScore - a.cumulativeScore
  )

  const winner = sortedPlayers[0]
  const isHumanWinner = winner?.isHuman

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950">
      {/* Background celebration effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {isHumanWinner && (
          <>
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse" />
          </>
        )}
      </div>

      <div className="bg-gradient-to-b from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-3xl p-8 w-full max-w-lg shadow-2xl border border-slate-700/50 relative">
        <h1 className="text-3xl font-black text-center mb-2 bg-gradient-to-r from-slate-200 to-slate-400 bg-clip-text text-transparent">
          Game Over!
        </h1>

        {/* Winner Announcement */}
        <div className="text-center mb-8 py-6">
          <p className="text-slate-400 mb-3 uppercase tracking-wider text-sm">Winner</p>
          <div className="relative inline-block">
            {isHumanWinner && (
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-500/20 via-yellow-500/20 to-amber-500/20 rounded-2xl blur-lg" />
            )}
            <p className={`text-5xl font-black relative ${
              isHumanWinner
                ? 'bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300 bg-clip-text text-transparent'
                : 'text-slate-300'
            }`}>
              {winner.name}
            </p>
          </div>
          <p className="text-3xl text-slate-300 mt-3 font-bold">
            {winner.cumulativeScore} <span className="text-lg text-slate-500">points</span>
          </p>
          {isHumanWinner && (
            <p className="text-green-400 mt-2 text-sm font-medium">
              Congratulations! You won!
            </p>
          )}
        </div>

        {/* Final Standings */}
        <div className="bg-slate-900/50 rounded-xl p-4 mb-6 border border-slate-700/30">
          <h2 className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-wider">
            Final Standings
          </h2>
          <div className="space-y-2">
            {sortedPlayers.map((player, index) => (
              <div
                key={player.id}
                className={`flex items-center justify-between p-3 rounded-xl transition-all ${
                  index === 0
                    ? 'bg-gradient-to-r from-amber-500/20 to-yellow-500/10 border border-amber-500/30'
                    : 'bg-slate-800/30 border border-slate-700/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Position badge */}
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      index === 0
                        ? 'bg-gradient-to-br from-amber-400 to-yellow-600 text-amber-900'
                        : index === 1
                        ? 'bg-gradient-to-br from-slate-300 to-slate-500 text-slate-800'
                        : index === 2
                        ? 'bg-gradient-to-br from-amber-600 to-amber-800 text-white'
                        : 'bg-slate-700 text-slate-400'
                    }`}
                  >
                    {index + 1}
                  </span>

                  <div>
                    <span className="text-white font-medium">{player.name}</span>
                    {player.isHuman && (
                      <span className="ml-2 text-[10px] bg-blue-500/30 text-blue-300 px-2 py-0.5 rounded-full">
                        YOU
                      </span>
                    )}
                  </div>
                </div>

                <span className={`font-mono font-bold ${
                  index === 0 ? 'text-amber-400 text-lg' : 'text-slate-300'
                }`}>
                  {player.cumulativeScore}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Play Again Button */}
        <button
          onClick={resetGame}
          className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-lg rounded-xl transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02]"
        >
          Play Again
        </button>
      </div>
    </div>
  )
}

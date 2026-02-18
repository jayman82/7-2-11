import { useState } from 'react'
import { useGameStore } from '@/store/gameStore'
import type { GameConfig } from '@/lib/types'

export default function Setup() {
  const startGame = useGameStore((state) => state.startGame)
  const [playerName, setPlayerName] = useState('')
  const [cpuCount, setCpuCount] = useState<1 | 2 | 3>(1)

  const handleStart = () => {
    if (!playerName.trim()) {
      alert('Please enter your name')
      return
    }

    const config: GameConfig = {
      playerName: playerName.trim(),
      cpuCount,
      gameMode: 'short',
    }

    startGame(config)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="bg-gradient-to-b from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-3xl p-8 w-full max-w-md shadow-2xl border border-slate-700/50 relative">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
            7-2-11
          </h1>
          <p className="text-slate-400">
            Build the best 5-card run to win!
          </p>
        </div>

        <div className="space-y-6">
          {/* Player Name */}
          <div>
            <label
              htmlFor="playerName"
              className="block text-sm font-medium text-slate-300 mb-2"
            >
              Your Name
            </label>
            <input
              id="playerName"
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
              maxLength={20}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && playerName.trim()) {
                  handleStart()
                }
              }}
            />
          </div>

          {/* CPU Count */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Number of Opponents
            </label>
            <div className="flex gap-3">
              {([1, 2, 3] as const).map((count) => (
                <button
                  key={count}
                  onClick={() => setCpuCount(count)}
                  className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                    cpuCount === count
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/25'
                      : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50 hover:text-slate-300 border border-slate-700/50'
                  }`}
                >
                  {count} CPU{count > 1 ? 's' : ''}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Rules */}
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/30">
            <p className="font-medium text-slate-300 mb-3 text-sm">Quick Rules</p>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-0.5">•</span>
                <span>Draw a card each turn from pile or discard</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400 mt-0.5">•</span>
                <span>Replace a card or discard & flip face-down</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-pink-400 mt-0.5">•</span>
                <span>Build runs of 5 consecutive numbers (e.g., 3-4-5-6-7)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400 mt-0.5">•</span>
                <span><strong>7s</strong> = +14 pts | <strong>11s</strong> = -22 pts</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-0.5">•</span>
                <span>7 rounds total — highest score wins!</span>
              </li>
            </ul>
          </div>

          {/* Start Button */}
          <button
            onClick={handleStart}
            disabled={!playerName.trim()}
            className={`w-full py-4 font-bold text-lg rounded-xl transition-all ${
              playerName.trim()
                ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white shadow-lg shadow-green-500/25 hover:shadow-green-500/40 hover:scale-[1.02]'
                : 'bg-slate-700 text-slate-500 cursor-not-allowed'
            }`}
          >
            Start Game
          </button>
        </div>
      </div>
    </div>
  )
}

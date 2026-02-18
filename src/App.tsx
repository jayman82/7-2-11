import { useGameStore } from '@/store/gameStore'
import Setup from '@/pages/Setup'
import Game from '@/pages/Game'
import Results from '@/pages/Results'

function App() {
  const phase = useGameStore((state) => state.phase)

  return (
    <div className="min-h-screen bg-game-bg">
      {phase === 'setup' && <Setup />}
      {(phase === 'playing' || phase === 'roundEnd') && <Game />}
      {phase === 'gameEnd' && <Results />}
    </div>
  )
}

export default App

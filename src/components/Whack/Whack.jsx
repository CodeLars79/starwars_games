import { useEffect, useState } from 'react'
import './Whack.css'

const HOLES = Array.from({ length: 9 }, (_, i) => i)

const Whack = () => {
  const [activeHole, setActiveHole] = useState(null)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [gameActive, setGameActive] = useState(false)
  const [finalScore, setFinalScore] = useState('')
  const [lastScore, setLastScore] = useState(
    () => Number(localStorage.getItem('whackGameScore')) || 0
  )

  // Run the mole and countdown loops while the game is active (700ms, as in the original).
  useEffect(() => {
    if (!gameActive) return

    const moleInterval = setInterval(() => {
      setActiveHole(Math.floor(Math.random() * HOLES.length))
    }, 700)

    const timerInterval = setInterval(() => {
      setTimeLeft((t) => (t <= 1 ? 0 : t - 1))
    }, 700)

    return () => {
      clearInterval(moleInterval)
      clearInterval(timerInterval)
    }
  }, [gameActive])

  // End the game when the clock runs out.
  useEffect(() => {
    if (gameActive && timeLeft === 0) {
      setGameActive(false)
      setActiveHole(null)
      setFinalScore(`Time's up! Your final score is ${score}.`)
      localStorage.setItem('whackGameScore', String(score))
      setLastScore(score)
    }
  }, [timeLeft, gameActive, score])

  const startGame = () => {
    if (gameActive) return
    setScore(0)
    setTimeLeft(30)
    setFinalScore('')
    setActiveHole(null)
    setGameActive(true)
  }

  const whack = (index) => {
    if (!gameActive) return
    if (index === activeHole) {
      setScore((s) => s + 1)
      setActiveHole(null)
    }
  }

  return (
    <div className="game-container">
      <h2 id="gameIntro" className={gameActive ? 'hidden' : ''}>
        Rise with the Rebellion and fend off the approaching Tie Fighters as
        they close in...
        <br />
        your bravery is needed!
      </h2>
      <div className="grid">
        {HOLES.map((i) => (
          <div
            key={i}
            className={`hole${activeHole === i ? ' active' : ''}`}
            id={`hole${i + 1}`}
            onClick={() => whack(i)}
          />
        ))}
      </div>
      <div className="info">
        <div className="info-bar">
          <h2>
            Time: <span id="timeLeft">{timeLeft}</span>s
          </h2>
          <h2>
            Score: <span id="score">{score}</span>
          </h2>
          <h2>
            Last Score: <span id="lastScore">{lastScore}</span>
          </h2>
          <button id="startButton" onClick={startGame}>
            {gameActive ? 'Game On!' : 'Start Game'}
          </button>
        </div>
        <p id="finalScore" className="final-score">
          {finalScore}
        </p>
      </div>
    </div>
  )
}

export default Whack

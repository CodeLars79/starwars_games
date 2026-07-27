import { useCallback, useEffect, useRef, useState } from 'react'
import './Worm.css'

const COLS = 16
const ROWS = 16
const SPEED = 130 // ms per step

const START = [
  { x: 7, y: 8 },
  { x: 6, y: 8 },
  { x: 5, y: 8 },
]

const randomFood = (snake) => {
  const taken = new Set(snake.map((s) => `${s.x},${s.y}`))
  const free = []
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      if (!taken.has(`${x},${y}`)) free.push({ x, y })
    }
  }
  return free[Math.floor(Math.random() * free.length)]
}

const Worm = () => {
  const [snake, setSnake] = useState(START)
  const [food, setFood] = useState({ x: 11, y: 8 })
  const [status, setStatus] = useState('idle') // idle | running | over
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(
    () => Number(localStorage.getItem('wormBest')) || 0
  )

  const snakeRef = useRef(snake)
  const foodRef = useRef(food)
  const dirRef = useRef({ x: 1, y: 0 })
  const nextDirRef = useRef({ x: 1, y: 0 })
  const scoreRef = useRef(0)
  const bestRef = useRef(best)
  const statusRef = useRef(status)

  useEffect(() => {
    statusRef.current = status
  }, [status])

  const endGame = useCallback(() => {
    setStatus('over')
    if (scoreRef.current > bestRef.current) {
      bestRef.current = scoreRef.current
      setBest(scoreRef.current)
      localStorage.setItem('wormBest', String(scoreRef.current))
    }
  }, [])

  const tick = useCallback(() => {
    const dir = nextDirRef.current
    dirRef.current = dir
    const head = snakeRef.current[0]
    const nx = head.x + dir.x
    const ny = head.y + dir.y

    // wall collision
    if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) {
      endGame()
      return
    }

    const eating = nx === foodRef.current.x && ny === foodRef.current.y
    const newSnake = [{ x: nx, y: ny }, ...snakeRef.current]
    if (!eating) newSnake.pop()

    // self collision (head vs rest)
    if (newSnake.slice(1).some((s) => s.x === nx && s.y === ny)) {
      endGame()
      return
    }

    snakeRef.current = newSnake
    setSnake(newSnake)

    if (eating) {
      scoreRef.current += 1
      setScore(scoreRef.current)
      const nf = randomFood(newSnake)
      foodRef.current = nf
      setFood(nf)
    }
  }, [endGame])

  // game loop
  useEffect(() => {
    if (status !== 'running') return
    const id = setInterval(tick, SPEED)
    return () => clearInterval(id)
  }, [status, tick])

  const setDirection = useCallback((d) => {
    // ignore reversals
    const cur = dirRef.current
    if (d.x === -cur.x && d.y === -cur.y) return
    nextDirRef.current = d
  }, [])

  // keyboard
  useEffect(() => {
    const onKey = (e) => {
      const map = {
        ArrowUp: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
        w: { x: 0, y: -1 },
        s: { x: 0, y: 1 },
        a: { x: -1, y: 0 },
        d: { x: 1, y: 0 },
      }
      const d = map[e.key]
      if (!d) return
      if (statusRef.current === 'running') e.preventDefault()
      setDirection(d)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setDirection])

  const startGame = () => {
    snakeRef.current = START
    foodRef.current = randomFood(START)
    dirRef.current = { x: 1, y: 0 }
    nextDirRef.current = { x: 1, y: 0 }
    scoreRef.current = 0
    setSnake(START)
    setFood(foodRef.current)
    setScore(0)
    setStatus('running')
  }

  const headKey = `${snake[0].x},${snake[0].y}`
  const bodySet = new Set(snake.slice(1).map((s) => `${s.x},${s.y}`))
  const foodKey = `${food.x},${food.y}`

  const cells = []
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const key = `${x},${y}`
      let cls = 'worm-cell'
      if (key === headKey) cls += ' worm-cell--head'
      else if (bodySet.has(key)) cls += ' worm-cell--body'
      else if (key === foodKey) cls += ' worm-cell--food'
      cells.push(<div key={key} className={cls} />)
    }
  }

  return (
    <div className="worm-container">
      <div className="worm-scoreboard">
        <span>Score: {score}</span>
        <span>Best: {best}</span>
      </div>

      <div className="worm-panel">
        <div
          className="worm-board"
          style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}
        >
          {cells}
          {status !== 'running' && (
            <div className="worm-overlay">
              <p className="worm-overlay__title">
                {status === 'over' ? 'Game Over' : 'Force Worm'}
              </p>
              <p className="worm-overlay__sub">
                {status === 'over'
                  ? `You collected ${score} ${score === 1 ? 'treat' : 'treats'}`
                  : 'Arrow keys or WASD to move'}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="worm-dpad">
        <button
          type="button"
          className="worm-dbtn worm-dbtn--up"
          onClick={() => setDirection({ x: 0, y: -1 })}
          aria-label="up"
        >
          ▲
        </button>
        <button
          type="button"
          className="worm-dbtn worm-dbtn--left"
          onClick={() => setDirection({ x: -1, y: 0 })}
          aria-label="left"
        >
          ◀
        </button>
        <button
          type="button"
          className="worm-dbtn worm-dbtn--down"
          onClick={() => setDirection({ x: 0, y: 1 })}
          aria-label="down"
        >
          ▼
        </button>
        <button
          type="button"
          className="worm-dbtn worm-dbtn--right"
          onClick={() => setDirection({ x: 1, y: 0 })}
          aria-label="right"
        >
          ▶
        </button>
      </div>

      <button className="worm-btn" type="button" onClick={startGame}>
        {status === 'idle' ? 'Start' : 'Restart'}
      </button>
    </div>
  )
}

export default Worm

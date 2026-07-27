import { useCallback, useEffect, useRef, useState } from 'react'
import './Tetris.css'

const COLS = 10
const ROWS = 20
const TICK = 550 // ms per gravity step

const SHAPES = {
  I: { color: '#2fa6ff', cells: [[1, 1, 1, 1]] },
  O: { color: '#ffd23f', cells: [[1, 1], [1, 1]] },
  T: { color: '#b06cff', cells: [[1, 1, 1], [0, 1, 0]] },
  S: { color: '#37d67a', cells: [[0, 1, 1], [1, 1, 0]] },
  Z: { color: '#ff4d4d', cells: [[1, 1, 0], [0, 1, 1]] },
  J: { color: '#4d7cff', cells: [[1, 0, 0], [1, 1, 1]] },
  L: { color: '#ff8c42', cells: [[0, 0, 1], [1, 1, 1]] },
}
const KEYS = Object.keys(SHAPES)
const LINE_SCORES = [0, 100, 300, 500, 800]

const emptyBoard = () =>
  Array.from({ length: ROWS }, () => Array(COLS).fill(null))

const rotate = (matrix) => {
  const rows = matrix.length
  const cols = matrix[0].length
  const out = Array.from({ length: cols }, () => Array(rows).fill(0))
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      out[x][rows - 1 - y] = matrix[y][x]
    }
  }
  return out
}

const spawnPiece = () => {
  const key = KEYS[Math.floor(Math.random() * KEYS.length)]
  const { color, cells } = SHAPES[key]
  return {
    color,
    cells,
    x: Math.floor((COLS - cells[0].length) / 2),
    y: 0,
  }
}

const collides = (board, piece, cells = piece.cells, px = piece.x, py = piece.y) => {
  for (let y = 0; y < cells.length; y++) {
    for (let x = 0; x < cells[y].length; x++) {
      if (!cells[y][x]) continue
      const bx = px + x
      const by = py + y
      if (bx < 0 || bx >= COLS || by >= ROWS) return true
      if (by >= 0 && board[by][bx]) return true
    }
  }
  return false
}

const merge = (board, piece) => {
  const out = board.map((row) => row.slice())
  piece.cells.forEach((row, y) => {
    row.forEach((v, x) => {
      if (v && piece.y + y >= 0) out[piece.y + y][piece.x + x] = piece.color
    })
  })
  return out
}

const clearLines = (board) => {
  const kept = board.filter((row) => row.some((c) => !c))
  const cleared = ROWS - kept.length
  while (kept.length < ROWS) kept.unshift(Array(COLS).fill(null))
  return { board: kept, cleared }
}

const Tetris = () => {
  const [board, setBoard] = useState(emptyBoard)
  const [piece, setPiece] = useState(null)
  const [status, setStatus] = useState('idle') // idle | running | over
  const [score, setScore] = useState(0)
  const [lines, setLines] = useState(0)
  const [best, setBest] = useState(
    () => Number(localStorage.getItem('tetrisBest')) || 0
  )

  const boardRef = useRef(board)
  const pieceRef = useRef(piece)
  const statusRef = useRef(status)
  const scoreRef = useRef(0)
  const bestRef = useRef(best)

  useEffect(() => {
    boardRef.current = board
  }, [board])
  useEffect(() => {
    pieceRef.current = piece
  }, [piece])
  useEffect(() => {
    statusRef.current = status
  }, [status])

  const lockAndNext = useCallback((landed) => {
    const merged = merge(boardRef.current, landed)
    const { board: cleared, cleared: n } = clearLines(merged)
    boardRef.current = cleared
    setBoard(cleared)
    if (n > 0) {
      scoreRef.current += LINE_SCORES[n]
      setScore(scoreRef.current)
      setLines((l) => l + n)
    }
    const next = spawnPiece()
    if (collides(cleared, next)) {
      pieceRef.current = null
      setPiece(null)
      setStatus('over')
      if (scoreRef.current > bestRef.current) {
        bestRef.current = scoreRef.current
        setBest(scoreRef.current)
        localStorage.setItem('tetrisBest', String(scoreRef.current))
      }
      return
    }
    pieceRef.current = next
    setPiece(next)
  }, [])

  const step = useCallback(() => {
    const p = pieceRef.current
    if (!p) return
    const moved = { ...p, y: p.y + 1 }
    if (collides(boardRef.current, moved)) {
      lockAndNext(p)
    } else {
      pieceRef.current = moved
      setPiece(moved)
    }
  }, [lockAndNext])

  // gravity loop
  useEffect(() => {
    if (status !== 'running') return
    const id = setInterval(step, TICK)
    return () => clearInterval(id)
  }, [status, step])

  const move = useCallback((dx) => {
    const p = pieceRef.current
    if (!p) return
    const moved = { ...p, x: p.x + dx }
    if (!collides(boardRef.current, moved)) {
      pieceRef.current = moved
      setPiece(moved)
    }
  }, [])

  const softDrop = useCallback(() => {
    const p = pieceRef.current
    if (!p) return
    const moved = { ...p, y: p.y + 1 }
    if (collides(boardRef.current, moved)) {
      lockAndNext(p)
    } else {
      pieceRef.current = moved
      setPiece(moved)
    }
  }, [lockAndNext])

  const hardDrop = useCallback(() => {
    const p = pieceRef.current
    if (!p) return
    let y = p.y
    while (!collides(boardRef.current, p, p.cells, p.x, y + 1)) y++
    lockAndNext({ ...p, y })
  }, [lockAndNext])

  const rotatePiece = useCallback(() => {
    const p = pieceRef.current
    if (!p) return
    const cells = rotate(p.cells)
    // simple wall kick: try in place, then nudge left/right
    for (const dx of [0, -1, 1, -2, 2]) {
      if (!collides(boardRef.current, p, cells, p.x + dx, p.y)) {
        const rotated = { ...p, cells, x: p.x + dx }
        pieceRef.current = rotated
        setPiece(rotated)
        return
      }
    }
  }, [])

  // keyboard
  useEffect(() => {
    const onKey = (e) => {
      if (statusRef.current !== 'running') return
      const handlers = {
        ArrowLeft: () => move(-1),
        ArrowRight: () => move(1),
        ArrowDown: () => softDrop(),
        ArrowUp: () => rotatePiece(),
        ' ': () => hardDrop(),
        a: () => move(-1),
        d: () => move(1),
        s: () => softDrop(),
        w: () => rotatePiece(),
      }
      const fn = handlers[e.key]
      if (fn) {
        e.preventDefault()
        fn()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [move, softDrop, hardDrop, rotatePiece])

  const startGame = () => {
    const fresh = emptyBoard()
    boardRef.current = fresh
    scoreRef.current = 0
    const first = spawnPiece()
    pieceRef.current = first
    setBoard(fresh)
    setPiece(first)
    setScore(0)
    setLines(0)
    setStatus('running')
  }

  // build display board (board + active piece)
  const display = board.map((row) => row.slice())
  if (piece) {
    piece.cells.forEach((row, y) => {
      row.forEach((v, x) => {
        const by = piece.y + y
        const bx = piece.x + x
        if (v && by >= 0 && by < ROWS && bx >= 0 && bx < COLS) {
          display[by][bx] = piece.color
        }
      })
    })
  }

  return (
    <div className="tetris-container">
      <div className="tetris-scoreboard">
        <span>Score: {score}</span>
        <span>Lines: {lines}</span>
        <span>Best: {best}</span>
      </div>

      <div className="tetris-panel">
        <div className="tetris-board">
          {display.map((row, y) =>
            row.map((cell, x) => (
              <div
                key={`${x},${y}`}
                className={`tetris-cell${cell ? ' filled' : ''}`}
                style={cell ? { background: cell } : undefined}
              />
            ))
          )}
          {status !== 'running' && (
            <div className="tetris-overlay">
              <p className="tetris-overlay__title">
                {status === 'over' ? 'Game Over' : 'Holo Blocks'}
              </p>
              <p className="tetris-overlay__sub">
                {status === 'over'
                  ? `Score ${score}`
                  : 'Arrows/WASD · Up rotates · Space drops'}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="tetris-controls">
        <button type="button" onClick={() => move(-1)} aria-label="left">
          ◀
        </button>
        <button type="button" onClick={rotatePiece} aria-label="rotate">
          ⟳
        </button>
        <button type="button" onClick={() => move(1)} aria-label="right">
          ▶
        </button>
        <button type="button" onClick={softDrop} aria-label="soft drop">
          ▼
        </button>
        <button type="button" onClick={hardDrop} aria-label="hard drop">
          ⤓
        </button>
      </div>

      <button className="tetris-btn" type="button" onClick={startGame}>
        {status === 'idle' ? 'Start' : 'Restart'}
      </button>
    </div>
  )
}

export default Tetris

import { useEffect, useRef, useState } from 'react'
import './Reflex.css'

const Reflex = () => {
  const [status, setStatus] = useState('idle') // idle | waiting | ready | result | early
  const [reaction, setReaction] = useState(null)
  const [best, setBest] = useState(
    () => Number(localStorage.getItem('reflexBest')) || 0
  )

  const timeoutRef = useRef(null)
  const startRef = useRef(0)

  useEffect(() => () => clearTimeout(timeoutRef.current), [])

  const arm = () => {
    setStatus('waiting')
    setReaction(null)
    const delay = 1500 + Math.random() * 2500
    timeoutRef.current = setTimeout(() => {
      startRef.current = performance.now()
      setStatus('ready')
    }, delay)
  }

  const handleZone = () => {
    if (status === 'idle' || status === 'result' || status === 'early') {
      arm()
      return
    }
    if (status === 'waiting') {
      clearTimeout(timeoutRef.current)
      setStatus('early')
      return
    }
    if (status === 'ready') {
      const ms = Math.round(performance.now() - startRef.current)
      setReaction(ms)
      setStatus('result')
      if (!best || ms < best) {
        setBest(ms)
        localStorage.setItem('reflexBest', String(ms))
      }
    }
  }

  const content = {
    idle: { title: 'Ready?', sub: 'Click to power up the hyperdrive' },
    waiting: { title: 'Wait...', sub: 'Jump when the stars streak green' },
    ready: { title: 'JUMP!', sub: 'Click now!' },
    result: {
      title: `${reaction} ms`,
      sub: 'Click to jump again',
    },
    early: { title: 'Too early!', sub: 'You jumped before lightspeed — click to retry' },
  }[status]

  return (
    <div className="reflex-container">
      <div className="reflex-scoreboard">
        <span>Best: {best ? `${best} ms` : '—'}</span>
      </div>

      <button
        type="button"
        className={`reflex-zone reflex-zone--${status}`}
        onClick={handleZone}
      >
        <span className="reflex-title">{content.title}</span>
        <span className="reflex-sub">{content.sub}</span>
      </button>
    </div>
  )
}

export default Reflex

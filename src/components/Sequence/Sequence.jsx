import { useEffect, useRef, useState } from 'react'
import './Sequence.css'

const PADS = [0, 1, 2, 3] // blue, green, red, purple lightsaber pads

const Sequence = () => {
  const [status, setStatus] = useState('idle') // idle | showing | input | over
  const [activePad, setActivePad] = useState(null)
  const [level, setLevel] = useState(0)
  const [message, setMessage] = useState('')
  const [best, setBest] = useState(
    () => Number(localStorage.getItem('seqBest')) || 0
  )

  const seqRef = useRef([])
  const posRef = useRef(0)
  const timeoutsRef = useRef([])

  const clearTimers = () => {
    timeoutsRef.current.forEach(clearTimeout)
    timeoutsRef.current = []
  }
  useEffect(() => clearTimers, [])

  const randPad = () => Math.floor(Math.random() * PADS.length)

  const showSequence = (seq) => {
    setStatus('showing')
    let i = 0
    const step = () => {
      if (i >= seq.length) {
        posRef.current = 0
        setStatus('input')
        return
      }
      setActivePad(seq[i])
      timeoutsRef.current.push(
        setTimeout(() => {
          setActivePad(null)
          timeoutsRef.current.push(
            setTimeout(() => {
              i += 1
              step()
            }, 220)
          )
        }, 480)
      )
    }
    timeoutsRef.current.push(setTimeout(step, 600))
  }

  const startGame = () => {
    clearTimers()
    const seq = [randPad()]
    seqRef.current = seq
    posRef.current = 0
    setLevel(1)
    setMessage('')
    showSequence(seq)
  }

  const handlePad = (pad) => {
    if (status !== 'input') return

    // brief feedback flash
    setActivePad(pad)
    timeoutsRef.current.push(setTimeout(() => setActivePad(null), 160))

    if (pad !== seqRef.current[posRef.current]) {
      const reached = seqRef.current.length
      setStatus('over')
      setMessage(`The dark side clouds your mind. You reached level ${reached}.`)
      return
    }

    posRef.current += 1

    if (posRef.current === seqRef.current.length) {
      const completed = seqRef.current.length
      if (completed > best) {
        setBest(completed)
        localStorage.setItem('seqBest', String(completed))
      }
      setStatus('showing')
      timeoutsRef.current.push(
        setTimeout(() => {
          const seq = [...seqRef.current, randPad()]
          seqRef.current = seq
          setLevel(seq.length)
          showSequence(seq)
        }, 800)
      )
    }
  }

  const statusText = {
    idle: 'Press Start and watch the sequence',
    showing: 'Watch closely...',
    input: 'Your turn — repeat the sequence',
    over: message,
  }[status]

  return (
    <div className="sequence-container">
      <div className="seq-scoreboard">
        <span>Level: {level}</span>
        <span>Best: {best}</span>
      </div>

      <div className={`pads${status === 'input' ? ' pads--live' : ''}`}>
        {PADS.map((pad) => (
          <button
            key={pad}
            type="button"
            className={`pad pad--${pad}${activePad === pad ? ' active' : ''}`}
            onClick={() => handlePad(pad)}
            disabled={status !== 'input'}
            aria-label={`pad ${pad + 1}`}
          />
        ))}
      </div>

      <p className="seq-status">{statusText}</p>

      <button className="seq-btn" type="button" onClick={startGame}>
        {status === 'idle' ? 'Start' : 'Restart'}
      </button>
    </div>
  )
}

export default Sequence

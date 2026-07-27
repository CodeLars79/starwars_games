import { useEffect, useRef, useState } from 'react'
import './Memory.css'

const MAX_TIME = 30

// Same 12-card set as the original (6 pairs), shuffled the same way.
const buildDeck = () => {
  const arr = [1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6]
  arr.sort(() => (Math.random() > 0.5 ? 1 : -1))
  return arr.map((img, id) => ({ id, img }))
}

const Memory = () => {
  const [cards, setCards] = useState(buildDeck)
  const [flipped, setFlipped] = useState([]) // indices currently face-up (unmatched)
  const [matched, setMatched] = useState([]) // indices already matched
  const [shaking, setShaking] = useState([]) // indices currently shaking
  const [flips, setFlips] = useState(0)
  const [timeLeft, setTimeLeft] = useState(MAX_TIME)
  const [isPlaying, setIsPlaying] = useState(false)

  const lockRef = useRef(false) // prevents flipping a 3rd card mid-comparison

  // Countdown timer — starts on the first flip, stops at 0.
  useEffect(() => {
    if (!isPlaying) return
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer)
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [isPlaying])

  // Evaluate a pair once two cards are face-up.
  useEffect(() => {
    if (flipped.length !== 2) return
    const [a, b] = flipped

    if (cards[a].img === cards[b].img) {
      setMatched((m) => [...m, a, b])
      setFlipped([])
      lockRef.current = false
      return
    }

    const shakeTimer = setTimeout(() => setShaking([a, b]), 400)
    const resetTimer = setTimeout(() => {
      setShaking([])
      setFlipped([])
      lockRef.current = false
    }, 1200)

    return () => {
      clearTimeout(shakeTimer)
      clearTimeout(resetTimer)
    }
  }, [flipped, cards])

  // Stop the clock once every pair is found.
  useEffect(() => {
    if (matched.length === cards.length) {
      setIsPlaying(false)
    }
  }, [matched, cards.length])

  const handleCardClick = (index) => {
    if (lockRef.current || timeLeft <= 0) return
    if (flipped.includes(index) || matched.includes(index)) return

    if (!isPlaying) setIsPlaying(true)
    setFlips((f) => f + 1)

    if (flipped.length === 0) {
      setFlipped([index])
    } else {
      lockRef.current = true
      setFlipped([flipped[0], index])
    }
  }

  const refresh = () => {
    setIsPlaying(false)
    setFlipped([])
    setMatched([])
    setShaking([])
    setFlips(0)
    setTimeLeft(MAX_TIME)
    lockRef.current = false
    // Mimics the original: let the cards flip down before swapping images.
    setTimeout(() => setCards(buildDeck()), 500)
  }

  return (
    <div className="wrapper">
      <ul className="cards">
        {cards.map((card, index) => {
          const isUp = flipped.includes(index) || matched.includes(index)
          const isShaking = shaking.includes(index)
          return (
            <li
              key={card.id}
              className={`card${isUp ? ' flip' : ''}${
                isShaking ? ' shake' : ''
              }`}
              onClick={() => handleCardClick(index)}
            >
              <div className="view front-view">
                <img src="/assets/card-back.png" alt="icon" />
              </div>
              <div className="view back-view">
                <img src={`/assets/img-${card.img}.png`} alt="card-img" />
              </div>
            </li>
          )
        })}
      </ul>
      <div className="details">
        <p className="time">
          Time:{' '}
          <span>
            <b>{timeLeft}</b>s
          </span>
        </p>
        <p className="flips">
          Flips:{' '}
          <span>
            <b>{flips}</b>
          </span>
        </p>
        <button onClick={refresh}>Refresh</button>
      </div>
    </div>
  )
}

export default Memory

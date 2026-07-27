import { useState } from 'react'
import './TicTacToe.css'

const imgX = '/assets/imgX.png'
const imgO = '/assets/imgO.png'

const winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

const loadBoard = () => {
  try {
    return JSON.parse(localStorage.getItem('board')) || Array(9).fill('')
  } catch {
    return Array(9).fill('')
  }
}

const checkWinner = (board) =>
  winningConditions.some(([a, b, c]) => {
    if (board[a] === '' || board[b] === '' || board[c] === '') return false
    return board[a] === board[b] && board[b] === board[c]
  })

const TicTacToe = () => {
  const [board, setBoard] = useState(loadBoard)
  const [currentPlayer, setCurrentPlayer] = useState(
    () => localStorage.getItem('currentPlayer') || 'X'
  )
  const [isGameActive, setIsGameActive] = useState(true)
  const [message, setMessage] = useState(null) // { win: 'X' } | { draw: true } | null

  const handleCellClick = (index) => {
    if (board[index] !== '' || !isGameActive) return

    const newBoard = [...board]
    newBoard[index] = currentPlayer
    setBoard(newBoard)
    localStorage.setItem('board', JSON.stringify(newBoard))
    localStorage.setItem('currentPlayer', currentPlayer)
    localStorage.setItem('isGameActive', 'true')

    if (checkWinner(newBoard)) {
      setMessage({ win: currentPlayer })
      setIsGameActive(false)
      localStorage.setItem('isGameActive', 'false')
      return
    }

    if (!newBoard.includes('')) {
      setMessage({ draw: true })
      setIsGameActive(false)
      localStorage.setItem('isGameActive', 'false')
      return
    }

    const next = currentPlayer === 'X' ? 'O' : 'X'
    setCurrentPlayer(next)
    localStorage.setItem('currentPlayer', next)
  }

  const resetGame = () => {
    setBoard(Array(9).fill(''))
    setCurrentPlayer('X')
    setIsGameActive(true)
    setMessage(null)
    localStorage.removeItem('board')
    localStorage.removeItem('currentPlayer')
    localStorage.removeItem('isGameActive')
  }

  return (
    <div className="tictactoe-container">
      <div id="board">
        {board.map((value, index) => (
          <div
            key={index}
            className="cell"
            data-index={index}
            onClick={() => handleCellClick(index)}
          >
            {value && (
              <img
                src={value === 'X' ? imgX : imgO}
                alt={value}
                className="xo-img"
              />
            )}
          </div>
        ))}
      </div>
      <button id="reset" onClick={resetGame}>
        Reset
      </button>
      <p id="message">
        {message?.win && (
          <>
            <img
              src={message.win === 'X' ? imgX : imgO}
              alt={message.win}
              className="xo-img"
            />{' '}
            wins!
          </>
        )}
        {message?.draw && "It's a draw!"}
      </p>
    </div>
  )
}

export default TicTacToe

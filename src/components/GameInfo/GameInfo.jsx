import './GameInfo.css'

const GameInfo = ({ title, text }) => {
  if (!title && !text) return null
  return (
    <section className="game-info">
      <span className="game-info__label">How to play</span>
      <h3 className="game-info__title">{title}</h3>
      <p className="game-info__text">{text}</p>
    </section>
  )
}

export default GameInfo

import './Header.css'

const Header = ({ onNavigate, onHome }) => {
  const go = (game) => (event) => {
    event.preventDefault()
    onNavigate(game)
  }

  return (
    <header>
      <div className="header-container">
        <img
          src="/assets/star-wars-logo-white.png"
          alt="Star Wars Logo"
          className="logo"
          onClick={onHome}
        />
        <nav>
          <ul>
            <li>
              <a href="#Memory" onClick={go('Memory')}>
                Memory
              </a>
            </li>
            <li>
              <a href="#TicTacToe" onClick={go('TicTacToe')}>
                TicTacToe
              </a>
            </li>
            <li>
              <a href="#Whack" onClick={go('Whack')}>
                Whack
              </a>
            </li>
            <li>
              <a href="#Sequence" onClick={go('Sequence')}>
                Sequence
              </a>
            </li>
            <li>
              <a href="#Worm" onClick={go('Worm')}>
                Worm
              </a>
            </li>
            <li>
              <a href="#Reflex" onClick={go('Reflex')}>
                Reflex
              </a>
            </li>
            <li>
              <a href="#Tetris" onClick={go('Tetris')}>
                Tetris
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header

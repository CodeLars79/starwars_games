import './Main.css'
import GameInfo from '../GameInfo/GameInfo.jsx'
import Memory from '../Memory/Memory.jsx'
import TicTacToe from '../TicTacToe/TicTacToe.jsx'
import Whack from '../Whack/Whack.jsx'
import Sequence from '../Sequence/Sequence.jsx'
import Reflex from '../Reflex/Reflex.jsx'
import Worm from '../Worm/Worm.jsx'
import Tetris from '../Tetris/Tetris.jsx'

const GAME_INFO = {
  Memory: {
    title: 'Memory',
    text: 'Flip two cards at a time to find matching pairs. Clear all six pairs before the timer runs out — fewer flips is a better run.',
  },
  TicTacToe: {
    title: 'Tic-Tac-Toe',
    text: 'Two players take turns placing X and O. Line up three in a row — across, down, or diagonally — to win. Your board is saved between visits.',
  },
  Whack: {
    title: 'Whac-a-Tie',
    text: 'Tie Fighters pop up across the grid. Click Start, then hit as many as you can before the timer runs out. Your last score is kept for comparison.',
  },
  Sequence: {
    title: 'Force Sequence',
    text: 'Watch the lightsaber pads flash a sequence, then repeat it back. Each round adds one more step — how far into the sequence can you get?',
  },
  Reflex: {
    title: 'Hyperspace Reflex',
    text: 'Click to power up, hold steady while the panel is red, then tap the instant it flashes green. Jump too early and you reset. Lower time wins.',
  },
  Worm: {
    title: 'Force Worm',
    text: 'Steer your worm with the arrow keys or WASD to eat the glowing treats. Each treat makes it longer — avoid hitting the walls or your own tail.',
  },
  Tetris: {
    title: 'Holo Blocks',
    text: 'Move and rotate the falling blocks to complete full rows, which then clear for points. Up rotates, Space hard-drops. It ends when the stack reaches the top.',
  },
}

const WelcomeMessage = () => (
  <div className="welcome-message">
    <img src="/assets/BGMain.png" alt="tie fighters" />
    <p>
      Join the Rebel heroes flickering the only light of hope in a heroic stand
      against the evil Galactic Empire.
    </p>
    <p>Select a game from the menu to start playing.</p>
    <p>
      And remember...
      <br />
      May the Force be with you, always.
    </p>
  </div>
)

const Main = ({ currentGame }) => {
  const renderGame = () => {
    switch (currentGame) {
      case 'Memory':
        return <Memory />
      case 'TicTacToe':
        return <TicTacToe />
      case 'Whack':
        return <Whack />
      case 'Sequence':
        return <Sequence />
      case 'Reflex':
        return <Reflex />
      case 'Worm':
        return <Worm />
      case 'Tetris':
        return <Tetris />
      default:
        return <WelcomeMessage />
    }
  }

  return (
    <main>
      <div id="content">
        {renderGame()}
        {GAME_INFO[currentGame] && (
          <GameInfo
            title={GAME_INFO[currentGame].title}
            text={GAME_INFO[currentGame].text}
          />
        )}
      </div>
    </main>
  )
}

export default Main

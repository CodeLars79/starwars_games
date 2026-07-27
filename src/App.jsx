import { useState } from 'react'
import Starfield from './components/Starfield/Starfield.jsx'
import Header from './components/Header/Header.jsx'
import Main from './components/Main/Main.jsx'
import Footer from './components/Footer/Footer.jsx'

const App = () => {
  // Replaces the old hash-based navigation + innerHTML swapping.
  const [currentGame, setCurrentGame] = useState('Welcome')

  return (
    <>
      <Starfield />
      <Header
        onNavigate={setCurrentGame}
        onHome={() => setCurrentGame('Welcome')}
      />
      <Main currentGame={currentGame} />
      <Footer />
    </>
  )
}

export default App

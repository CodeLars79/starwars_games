# Star Wars Mini Games Project

## 🎮 Overview
Welcome to the Star Wars Mini Games project! This project is a collection of interactive web-based mini-games inspired by the Star Wars universe. You'll find classic games like Memory, Tic-Tac-Toe, and Whac-a-mole, each featuring Star Wars-themed elements and assets.

## 🌌 Games Included:
Memory Game: Test your memory by matching pairs of cards.
Tic-Tac-Toe: Play a classic game of Tic-Tac-Toe with Star Wars icons.
Whac-a-Mole: Defend against Tie Fighters by whacking them as they appear.
Force Sequence: A Simon-style memory game — watch the lightsaber pads flash, then repeat the growing sequence. Tracks your best level.
Hyperspace Reflex: A reaction test — wait for the jump signal, then tap as fast as you can. Tracks your best time.
Force Worm: A snake game — steer your worm with the arrow keys/WASD to eat glowing treats and grow, without hitting the walls or yourself. Tracks your best.
Holo Blocks: A simple Tetris — move and rotate falling blocks to clear full rows. Arrows/WASD move, Up rotates, Space hard-drops. Tracks your best.

## 🛠️ Technologies Used
- React 18
- Vite (build tool & dev server)
- CSS3 (traditional stylesheets, one per component)
- JavaScript (ES6+)
- Local Storage (for saving game states and scores)

## 🚀 Getting Started
### Prerequisites
Ensure you have the following installed:
- Node.js (v16.x or higher)
- npm (Node Package Manager)

### Install dependencies: *npm install*

### Run the Development Server: *npm run dev*
- This will start the Vite development server. Open your browser and navigate to *http://localhost:5173* to explore the games.

### Build for production: *npm run build*
- Outputs a static bundle to the *dist/* folder. Preview it with *npm run preview*.

## 🗂️ Project Structure
```
starwars-gamehub/
├── index.html            # Vite entry HTML (mounts #root)
├── vite.config.js        # Vite + @vitejs/plugin-react
├── public/assets/        # Images (served from /assets/...)
└── src/
    ├── main.jsx          # React entry point
    ├── App.jsx           # Holds the current-game navigation state
    ├── style.css         # Global styles
    └── components/
        ├── Starfield/     Starfield.jsx + Starfield.css   (animated background)
        ├── Header/        Header.jsx  + Header.css
        ├── Footer/        Footer.jsx  + Footer.css
        ├── Main/          Main.jsx    + Main.css
        ├── Memory/        Memory.jsx  + Memory.css
        ├── TicTacToe/     TicTacToe.jsx + TicTacToe.css
        ├── Whack/         Whack.jsx   + Whack.css
        ├── Sequence/      Sequence.jsx + Sequence.css     (Force Sequence)
        ├── Reflex/        Reflex.jsx  + Reflex.css        (Hyperspace Reflex)
        ├── Worm/          Worm.jsx    + Worm.css          (Force Worm / snake)
        ├── Tetris/        Tetris.jsx  + Tetris.css        (Holo Blocks)
        └── GameInfo/      GameInfo.jsx + GameInfo.css     (per-game how-to-play)
```
Each component keeps its own traditional `.css` file, imported directly into the component.

## 🕹️ How to Play
### Memory Game
- Click on a card to flip it over.
- Match pairs of cards before time runs out.
- Track your flips and time using the counters displayed.

### Tic-Tac-Toe
- Play against a friend or yourself by taking turns as 'X' or 'O'.
- The game board is automatically saved using local storage, so you can continue even after refreshing the page.

### Whac-a-Mole
- Hit as many Tie Fighters as possible before the timer runs out.
- Track your current score, and aim to beat your previous high score saved in local storage.

## ⚠️ Known Issues
- The games may not be fully responsive on smaller screens.
- Some browsers may block local storage if running in private/incognito mode.

## ✨ Credits
- Developed by: Lars Sørensen
- Converted to React + Vite while preserving the original styling and assets.
- Star Wars assets are owned by their respective copyright holders and are used here for educational purposes.


## 🤍 ENJOY!

import React from 'react';
import GameBoard from './components/GameBoard';
import { GameProvider } from './context/GameContext';

function App() {
  return (
    <GameProvider>
      <div className="h-screen bg-[#1a1b2e] flex flex-col overflow-hidden">
        <GameBoard />
      </div>
    </GameProvider>
  );
}

export default App;
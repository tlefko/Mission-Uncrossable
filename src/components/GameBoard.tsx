import React from 'react';
import GameGrid from './GameGrid';
import GameControls from './GameControls';

const GameBoard: React.FC = () => {
  return (
    <div className="relative h-full">
      <GameGrid />
      <GameControls />
    </div>
  );
};

export default GameBoard;
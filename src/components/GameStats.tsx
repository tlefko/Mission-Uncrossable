import React from 'react';
import { useGameContext } from '../context/GameContext';
import { TrendingUp, AlertTriangle } from 'lucide-react';

const GameStats: React.FC = () => {
  const { 
    betAmount, 
    selectedMines, 
    isGameActive, 
    safeCellsRemaining,
    currentMultiplier,
    nextMultiplier,
    winAmount,
    totalRevealedCells
  } = useGameContext();
  
  const gridSize = 5; // This should match the size used in context
  const totalCells = gridSize * gridSize;
  const calculateWinProbability = () => {
    if (safeCellsRemaining <= 0) return 0;
    const remainingCells = totalCells - totalRevealedCells;
    if (remainingCells <= 0) return 0;
    
    return ((safeCellsRemaining / remainingCells) * 100).toFixed(1);
  };

  return (
    <div className="flex flex-col md:flex-row justify-between gap-4">
      <div className="bg-gray-700 rounded-lg p-4 flex-1">
        <h3 className="text-gray-300 text-sm font-medium mb-2">Game Stats</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
          <div className="bg-gray-800 p-2 rounded flex flex-col">
            <span className="text-gray-400">Bet</span>
            <span className="text-white font-bold">${betAmount}</span>
          </div>
          <div className="bg-gray-800 p-2 rounded flex flex-col">
            <span className="text-gray-400">Mines</span>
            <span className="text-white font-bold">{selectedMines}</span>
          </div>
          <div className="bg-gray-800 p-2 rounded flex flex-col">
            <span className="text-gray-400">Revealed</span>
            <span className="text-white font-bold">{totalRevealedCells}/{totalCells}</span>
          </div>
          <div className="bg-gray-800 p-2 rounded flex flex-col">
            <span className="text-gray-400">Safe Cells</span>
            <span className="text-white font-bold">{safeCellsRemaining}</span>
          </div>
        </div>
      </div>
      
      {isGameActive && (
        <div className="bg-gray-700 rounded-lg p-4 flex-1">
          <h3 className="text-gray-300 text-sm font-medium mb-2">
            <TrendingUp className="inline mr-1 h-4 w-4 text-emerald-400" />
            Multiplier Stats
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
            <div className="bg-gray-800 p-2 rounded flex flex-col">
              <span className="text-gray-400">Current</span>
              <span className="text-emerald-400 font-bold">{currentMultiplier.toFixed(2)}x</span>
            </div>
            <div className="bg-gray-800 p-2 rounded flex flex-col">
              <span className="text-gray-400">Next</span>
              <span className="text-blue-400 font-bold">{nextMultiplier.toFixed(2)}x</span>
            </div>
            <div className="bg-gray-800 p-2 rounded flex flex-col">
              <span className="text-gray-400">Potential Win</span>
              <span className="text-white font-bold">${winAmount.toFixed(2)}</span>
            </div>
            <div className="bg-gray-800 p-2 rounded flex flex-col">
              <span className="text-gray-400">Win Chance</span>
              <span className="text-white font-bold">{calculateWinProbability()}%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameStats;
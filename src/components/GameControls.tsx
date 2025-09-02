import React from 'react';
import { useGameContext } from '../context/GameContext';

const GameControls: React.FC = () => {
  const { 
    gameState, 
    setBetAmount, 
    startGame,
    cashOut,
    moveChicken
  } = useGameContext();

  const increaseBet = () => {
    if (!gameState.isActive && gameState.betAmount < gameState.balance) {
      setBetAmount(Math.min(gameState.betAmount + 1, gameState.balance));
    }
  };

  const decreaseBet = () => {
    if (!gameState.isActive && gameState.betAmount > 1) {
      setBetAmount(Math.max(gameState.betAmount - 1, 1));
    }
  };

  const handleBetInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!gameState.isActive) {
      const value = Math.max(1, Math.min(gameState.balance, parseInt(e.target.value) || 1));
      setBetAmount(value);
    }
  };

  const handleMoveOrStart = () => {
    if (!gameState.isActive) {
      if (gameState.balance < gameState.betAmount) {
        alert('Insufficient balance!');
        return;
      }
      startGame();
    } else {
      moveChicken();
    }
  };

  const canCashOut = gameState.isActive && gameState.currentPosition >= 0;

  return (
    <div className="absolute bottom-6 left-6 right-6 z-40">
      <div className="flex justify-between items-end">
        {/* Left Side - Balance */}
        <div className="flex flex-col items-start space-y-3">
          <div className="bg-black/60 backdrop-blur-sm px-4 py-3 rounded-lg border border-white/10">
            <div className="text-white/60 text-sm mb-1">Balance</div>
            <div className="text-xl font-bold text-white">${gameState.balance.toFixed(2)}</div>
          </div>
          
          <div className="bg-pink-500/20 backdrop-blur-sm px-4 py-3 rounded-lg border border-pink-300/30">
            <div className="text-pink-200 text-sm mb-1">Bet Amount</div>
            <div className="text-xl font-bold text-pink-100">${gameState.betAmount.toFixed(2)}</div>
          </div>
          
          {gameState.isActive && (
            <div className="bg-black/60 backdrop-blur-sm px-4 py-3 rounded-lg border border-white/10">
              <div className="text-white/60 text-sm mb-1">Current Multiplier</div>
              <div className="text-lg font-bold text-[#6c5dd3]">{gameState.currentMultiplier.toFixed(2)}x</div>
            </div>
          )}
        </div>

        {/* Center - Game Buttons */}
        <div className="flex items-end gap-4">
          {/* Bet Button */}
          <div className="flex flex-col items-center">
            <button
              onClick={() => {}}
              disabled={gameState.isActive}
              className="relative transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <img 
                src="/images/buttons/BET.png" 
                alt="Bet" 
                className="w-16 h-16 object-contain drop-shadow-lg"
              />
            </button>
          </div>

          {/* Jump/Move Button */}
          <div className="flex flex-col items-center">
            <button 
              className="relative transition-all duration-200 hover:scale-105 active:scale-95"
              onClick={handleMoveOrStart}
            >
              <img 
                src="/images/buttons/JUMP.png" 
                alt={gameState.isActive ? "Move Forward" : "Start Game"} 
                className="w-20 h-20 object-contain drop-shadow-lg"
              />
            </button>
          </div>

          {/* Collect Button */}
          <div className="flex flex-col items-center">
            <button 
              className={`relative transition-all duration-200 ${canCashOut ? 'hover:scale-105 active:scale-95' : 'cursor-not-allowed'}`}
              onClick={canCashOut ? cashOut : undefined}
              disabled={!canCashOut}
            >
              <img 
                src="/images/buttons/COLLECT.png" 
                alt="Collect" 
                className={`w-16 h-16 object-contain drop-shadow-lg ${!canCashOut ? 'grayscale opacity-50' : ''}`}
              />
            </button>
            {canCashOut && (
              <div className="mt-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-white text-sm border border-white/10">
                ${(gameState.betAmount * gameState.currentMultiplier).toFixed(2)}
              </div>
            )}
          </div>
        </div>

        {/* Right Side - Bet Menu */}
        <div className="flex flex-col items-end space-y-3">
          <div className="bg-pink-500/20 backdrop-blur-sm px-4 py-3 rounded-lg border border-pink-300/30">
            <div className="text-pink-200 text-sm mb-2">Adjust Bet</div>
            <div className="flex items-center space-x-2">
              <button
                onClick={decreaseBet}
                disabled={gameState.isActive}
                className="w-8 h-8 bg-pink-500/30 hover:bg-pink-500/50 disabled:opacity-50 disabled:cursor-not-allowed rounded border border-pink-300/40 flex items-center justify-center text-pink-200 transition-all duration-200"
              >
                ←
              </button>
              <input
                type="number"
                value={gameState.betAmount}
                onChange={handleBetInput}
                disabled={gameState.isActive}
                min="1"
                max={gameState.balance}
                className="w-20 px-2 py-1 bg-pink-500/20 border border-pink-300/40 rounded text-center text-pink-100 placeholder-pink-300/50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:border-pink-300/60"
              />
              <button
                onClick={increaseBet}
                disabled={gameState.isActive}
                className="w-8 h-8 bg-pink-500/30 hover:bg-pink-500/50 disabled:opacity-50 disabled:cursor-not-allowed rounded border border-pink-300/40 flex items-center justify-center text-pink-200 transition-all duration-200"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameControls;
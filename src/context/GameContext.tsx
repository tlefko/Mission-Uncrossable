import React, { createContext, useContext, useState } from 'react';
import { GameState, GameContextType, Difficulty, DifficultyConfig } from '../types/gameTypes';

const difficultyConfigs: Record<Difficulty, DifficultyConfig> = {
  easy: {
    collisionProbability: 1/25,
    startingMultiplier: 1,
    maxMultiplier: 24
  },
  medium: {
    collisionProbability: 3/25,
    startingMultiplier: 1.09,
    maxMultiplier: 2208
  },
  hard: {
    collisionProbability: 5/25,
    startingMultiplier: 1.20,
    maxMultiplier: 51004.80
  },
  daredevil: {
    collisionProbability: 10/25,
    startingMultiplier: 1.60,
    maxMultiplier: 3138009.60
  }
};

const initialGameState: GameState = {
  isActive: false,
  currentPosition: -1, // Start off-screen
  currentMultiplier: 1,
  betAmount: 0,
  difficulty: 'medium',
  mode: 'manual',
  isDemo: true,
  completedLanes: [],
  balance: 1000.00
}

const GameContext = createContext<GameContextType>({} as GameContextType);

export const useGameContext = () => useContext(GameContext);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [showWinSpot, setShowWinSpot] = useState(false);

  const setBetAmount = (amount: number) => {
    setGameState(prev => ({
      ...prev,
      betAmount: amount,
      isDemo: amount < 0.01
    }));
  };

  const setDifficulty = (difficulty: Difficulty) => {
    setGameState(prev => ({
      ...prev,
      difficulty,
      currentMultiplier: difficultyConfigs[difficulty].startingMultiplier
    }));
  };

  const setMode = (mode: 'manual' | 'auto') => {
    setGameState(prev => ({ ...prev, mode }));
  };

  const startGame = () => {
    // First check if player has enough balance
    if (gameState.balance < gameState.betAmount) {
      console.log('Insufficient balance');
      return;
    }
    
    // Subtract bet from balance immediately
    setGameState(prev => ({
      ...prev,
      isActive: true,
      currentPosition: -1,
      currentMultiplier: difficultyConfigs[prev.difficulty].startingMultiplier,
      completedLanes: [],
      balance: Math.round((prev.balance - prev.betAmount) * 100) / 100
    }));
  };

  const cashOut = () => {
    if (!gameState.isActive) return;
    
    // Show win spot briefly before cashing out
    setShowWinSpot(true);
    
    const winAmount = gameState.betAmount * gameState.currentMultiplier;
    console.log(`Cashing out: $${winAmount.toFixed(2)}`);
    
    // Keep game active temporarily to show win spot and chicken
    setGameState(prev => ({
      ...prev,
      balance: Math.round((prev.balance + winAmount) * 100) / 100
    }));
    
    // After 2 seconds, hide win spot and end game
    setTimeout(() => {
      setShowWinSpot(false);
      setGameState(prev => ({
        ...prev,
        isActive: false,
        currentPosition: -1
      }));
    }, 2000);
  };

  const moveChicken = () => {
    if (!gameState.isActive) return;

    const config = difficultyConfigs[gameState.difficulty];
    const hitObstacle = Math.random() < config.collisionProbability;

    if (hitObstacle) {
      console.log('Game over - hit obstacle');
      setGameState(prev => ({
        ...prev,
        isActive: false,
        currentPosition: -1
      }));
      return;
    }

    setGameState(prev => ({
      ...prev,
      currentPosition: prev.currentPosition + 1,
      currentMultiplier: Math.min(
        prev.currentMultiplier * 1.2,
        config.maxMultiplier
      ),
      completedLanes: [...prev.completedLanes, prev.currentPosition + 1]
    }));
  };

  return (
    <GameContext.Provider value={{
      gameState,
      showWinSpot,
      difficultyConfigs,
      setBetAmount,
      setDifficulty,
      setMode,
      startGame,
      cashOut,
      moveChicken
    }}>
      {children}
    </GameContext.Provider>
  );
};
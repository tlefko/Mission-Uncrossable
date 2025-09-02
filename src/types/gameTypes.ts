export type Difficulty = 'easy' | 'medium' | 'hard' | 'daredevil';

export interface DifficultyConfig {
  collisionProbability: number;
  startingMultiplier: number;
  maxMultiplier: number;
}

export interface GameState {
  isActive: boolean;
  currentPosition: number;
  currentMultiplier: number;
  betAmount: number;
  difficulty: Difficulty;
  mode: 'manual' | 'auto';
  isDemo: boolean;
  completedLanes: number[];
}

export interface GameContextType {
  gameState: GameState;
  showWinSpot: boolean;
  difficultyConfigs: Record<Difficulty, DifficultyConfig>;
  setBetAmount: (amount: number) => void;
  setDifficulty: (difficulty: Difficulty) => void;
  setMode: (mode: 'manual' | 'auto') => void;
  startGame: () => void;
  cashOut: () => void;
  moveChicken: () => void;
}
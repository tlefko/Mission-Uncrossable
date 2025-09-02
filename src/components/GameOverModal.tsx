import React, { useEffect } from 'react';
import { X, Award, TrendingDown } from 'lucide-react';

interface GameOverModalProps {
  result: 'win' | 'lose' | null;
  winAmount: number;
  onPlayAgain: () => void;
}

const GameOverModal: React.FC<GameOverModalProps> = ({ result, winAmount, onPlayAgain }) => {
  useEffect(() => {
    // Add any animations or sound effects here
  }, []);

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-80 backdrop-blur-sm transition-all">
      <div className="bg-gray-800 rounded-xl p-6 max-w-md w-full shadow-2xl border-2 border-gray-700 transform animate-fadeIn">
        <div className="text-center">
          {result === 'win' ? (
            <>
              <div className="w-20 h-20 rounded-full bg-emerald-500 mx-auto flex items-center justify-center mb-4">
                <Award className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">You Won!</h2>
              <p className="text-gray-300 mb-4">Congratulations on your victory!</p>
              <div className="text-3xl font-bold text-emerald-400 mb-6">${winAmount.toFixed(2)}</div>
            </>
          ) : (
            <>
              <div className="w-20 h-20 rounded-full bg-red-500 mx-auto flex items-center justify-center mb-4">
                <X className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Game Over</h2>
              <p className="text-gray-300 mb-4">Better luck next time!</p>
              <div className="text-3xl font-bold text-red-400 mb-6">-${winAmount.toFixed(2)}</div>
            </>
          )}

          <div className="flex space-x-3">
            <button
              className="flex-1 py-3 px-4 bg-gray-700 rounded-md font-medium hover:bg-gray-600 transition-colors"
              onClick={() => {}}
            >
              View History
            </button>
            <button
              className="flex-1 py-3 px-4 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-md font-medium hover:from-emerald-600 hover:to-blue-600 transition-colors"
              onClick={onPlayAgain}
            >
              Play Again
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameOverModal;
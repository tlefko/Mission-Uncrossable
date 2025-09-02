import React from 'react';
import { X, Circle, Star } from 'lucide-react';
import { CellState } from '../types/gameTypes';

interface GridCellProps {
  cell: CellState;
  row: number;
  col: number;
  onClick: () => void;
  disabled: boolean;
}

const GridCell: React.FC<GridCellProps> = ({ cell, row, col, onClick, disabled }) => {
  // Determine the cell content based on its state
  const getCellContent = () => {
    if (cell.revealed) {
      if (cell.hasMine) {
        return (
          <div className="absolute inset-0 flex items-center justify-center">
            <X className="text-red-500 h-6 w-6 animate-pulse" />
          </div>
        );
      } else {
        return (
          <div className="absolute inset-0 flex items-center justify-center">
            <Circle className="text-emerald-400 h-6 w-6" />
          </div>
        );
      }
    } else if (cell.flagged) {
      return (
        <div className="absolute inset-0 flex items-center justify-center">
          <Star className="text-yellow-400 h-6 w-6" />
        </div>
      );
    }
    return null;
  };

  // Cell styling based on its state
  const getCellClasses = () => {
    let classes = "relative aspect-square rounded-md cursor-pointer transform transition-all duration-300 flex items-center justify-center";
    
    if (cell.revealed) {
      classes += " bg-gray-700";
      if (cell.hasMine) {
        classes += " border-2 border-red-500";
      } else {
        classes += " border-2 border-emerald-400";
      }
    } else {
      classes += " hover:scale-[1.03] active:scale-95 bg-gradient-to-br from-gray-700 to-gray-800 border-2 border-gray-600";
      if (disabled) {
        classes += " opacity-50 cursor-not-allowed";
      } else {
        classes += " hover:border-gray-500 hover:from-gray-600 hover:to-gray-700";
      }
    }
    
    return classes;
  };

  return (
    <button 
      className={getCellClasses()}
      onClick={onClick}
      disabled={disabled || cell.revealed}
      aria-label={`Cell at row ${row+1}, column ${col+1}`}
    >
      {getCellContent()}
    </button>
  );
};

export default GridCell;
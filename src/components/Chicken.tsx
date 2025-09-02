import React from 'react';

interface ChickenProps {
  position: number;
}

const Chicken: React.FC<ChickenProps> = ({ position }) => {
  const getChickenPosition = () => {
    if (position === -1) {
      // Starting position in the green area
      return '72px'; // Slightly right of center in the 128px starting area
    }
    // In lanes: offset by starting area width + lane position
    return `calc(148px + ${position * (100/5.8)}% + ${(100/5.8)/3}%)`;
  };

  return (
    <div
      className="absolute top-1/2 w-32 h-32 transition-all duration-200 z-30 opacity-100"
      style={{
        left: getChickenPosition(),
        transform: 'translate(-50%, -50%)',
      }}
    >
      <img 
        src="/images/chicken/chicken.gif" 
        alt="Chicken" 
        className="w-full h-full object-contain drop-shadow-2xl opacity-100"
      />
    </div>
  );
};
export default Chicken;
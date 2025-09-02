import React from 'react';
import { useState, useEffect, useMemo } from 'react';
import { useGameContext } from '../context/GameContext';
import Car from './Car';
import Chicken from './Chicken';

const GameGrid: React.FC = () => {
  const { gameState, showWinSpot, moveChicken } = useGameContext();

  const carImages = useMemo(() => [
    '/images/cars/car1.png',
    '/images/cars/car2.png',
    '/images/cars/car3.png'
  ], []);

  // Generate random cars for each lane
  const generateCars = useMemo(() => {
    const cars = [];
    for (let lane = 0; lane < 6; lane++) {
      // Don't spawn cars in completed lanes
      if (!gameState.completedLanes.includes(lane)) {
        cars.push({
          id: `${lane}-0`,
          lane,
          speed: Math.random() * 2 + 3, // 3-5 seconds
          delay: Math.random() * 5, // Random delay up to 5 seconds
          carImage: carImages[Math.floor(Math.random() * carImages.length)]
        });
      }
    }
    return cars;
  }, [carImages, gameState.completedLanes]);

  return (
    <div 
      className="relative h-full overflow-hidden cursor-pointer w-full"
      style={{
        backgroundImage: 'url(/images/background/bg.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'left center',
        backgroundRepeat: 'no-repeat',
        opacity: 1
      }}
      onClick={moveChicken}
    >
      {/* Starting area */}
      <div className="absolute left-0 w-32 h-full bg-green-600/20 border-r-2 border-white/5">
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10">
          <div className="text-sm text-white/70 font-semibold">START</div>
        </div>
        {/* Grass pattern */}
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-8 border-b border-green-500/20" />
          ))}
        </div>
      </div>

      {/* Lane markers */}
      <div className="absolute left-32 right-4 top-0 bottom-0 grid grid-cols-6 gap-0">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="relative border-r-2 border-dashed border-white/5 h-full">
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10">
              <div className="text-sm text-white/60">
                {((i + 1) * 1.2).toFixed(2)}x
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Cars */}
      {gameState.isActive && generateCars.map((car) => (
        <Car
          key={car.id}
          lane={car.lane}
          speed={car.speed}
          carImage={car.carImage}
        />
      ))}
      
      {/* Middle line across lanes */}
      <img 
        src="/images/assets/GLOW.png"
        alt="Glow effect"
        className="absolute top-1/2 z-10 opacity-80"
        style={{
          left: '128px',
          right: '16px',
          transform: 'translateY(-50%)',
          width: 'calc(100% - 144px)',
        }}
      />
      
      {/* Chicken */}
      {(gameState.isActive || showWinSpot) && (
        <>
          <Chicken position={gameState.currentPosition} />
          {/* WIN SPOT underneath chicken when collecting */}
          {showWinSpot && (
            <div
              className="absolute top-1/2 w-32 h-32 z-20"
              style={{
                top: 'calc(50% + 35px)',
                left: gameState.currentPosition === -1 
                  ? '72px' 
                  : `calc(148px + ${gameState.currentPosition * (100/5.8)}% + ${(100/5.8)/3}%)`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <img 
                src="/images/assets/WIN SPOT.png" 
                alt="Win Spot" 
                className="w-full h-full object-contain"
              />
            </div>
          )}
        </>
      )}
      
      {/* XP Markers in center of each lane */}
      {Array.from({ length: 6 }).map((_, i) => {
        // Don't show marker if chicken is currently in this lane
        if (gameState.currentPosition === i) return null;
        
        // Show happy.png for completed lanes (lanes the chicken has passed through)
        const isCompletedLane = gameState.currentPosition > i;
        const imageSrc = isCompletedLane 
          ? '/images/XP Markers/happy.png'
          : `/images/XP Markers/lane ${i + 1}.png`;
        
        return (
          <div
            key={`xp-marker-${i}`}
            className="absolute top-1/2 w-32 h-32 z-15"
            style={{
              left: `calc(148px + ${i * (100/5.8)}% + ${(100/5.8)/3}%)`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            {/* Lane marker - fades out when completed */}
            <img 
              src={`/images/XP Markers/lane ${i + 1}.png`}
              alt={`Lane ${i + 1} XP Marker`}
              className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-1000 ${
                isCompletedLane ? 'opacity-0' : 'opacity-80'
              }`}
            />
            
            {/* Happy marker - fades in when completed */}
            <img 
              src="/images/XP Markers/happy.png"
              alt="Completed Lane"
              className={`absolute inset-0 w-full h-full object-contain transition-all duration-1000 ${
                isCompletedLane 
                  ? 'opacity-100 scale-110' 
                  : 'opacity-0 scale-90'
              }`}
              style={{
                filter: isCompletedLane ? 'brightness(1.2) saturate(1.3) drop-shadow(0 0 10px rgba(34, 197, 94, 0.5))' : 'brightness(1)',
                animation: isCompletedLane ? 'pulse 2s ease-in-out infinite' : 'none'
              }}
            />
          </div>
        );
      })}
      
      {/* Crossing markers for completed lanes */}
      {gameState.completedLanes.concat(gameState.currentPosition >= 0 ? [gameState.currentPosition] : []).map((lane) => (
        <div
          key={`marker-${lane}`}
          className="absolute w-24 h-24 z-20"
          style={{
            top: 'calc(50% - 200px)',
            left: `calc(148px + ${lane * (100/5.8)}% + ${(100/5.8)/3}%)`,
            transform: 'translateX(-50%)',
          }}
        >
          <img 
            src="/images/assets/barricade.png" 
            alt="Lane blocked" 
            className="w-full h-full object-contain drop-shadow-lg"
          />
        </div>
      ))}
    </div>
  );
};
export default GameGrid;
import React from 'react';
import { motion } from 'framer-motion';

interface CarProps {
  lane: number;
  speed: number;
  carImage: string;
}

const Car: React.FC<CarProps> = ({ lane, speed, carImage }) => {
  return (
    <motion.div
      className="absolute h-28 z-10 px-4"
      style={{
        left: `calc(128px + ${(lane * 100) / 5.8}%)`,
        width: `${100/5.8}%`,
      }}
      initial={{ y: -112 }} // Start above screen (height of car)
      animate={{ y: 'calc(100vh + 112px)' }} // End below screen
      transition={{
        duration: speed,
        repeat: Infinity,
        ease: "linear",
        repeatDelay: Math.random() * 4 + 3 // 3-7 second delay between cars
      }}
    >
      <img 
        src={carImage} 
        alt="Car" 
       className="w-full h-full object-contain drop-shadow-lg max-w-full"
       style={{ maxWidth: '60px', width: '60px' }}
      />
    </motion.div>
  );
};

export default Car;
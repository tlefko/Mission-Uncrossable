import React from 'react';
import { TrendingUp } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 py-4 px-6 flex justify-between items-center shadow-lg">
      <div className="flex items-center">
        <TrendingUp className="text-emerald-400 h-8 w-8 mr-2" />
        <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">
          Mission Uncrossable
        </h1>
      </div>
      <div className="hidden md:flex items-center space-x-4">
        <button className="px-4 py-2 rounded-md bg-gray-700 hover:bg-gray-600 transition-colors">
          Rules
        </button>
        <button className="px-4 py-2 rounded-md bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 transition-colors">
          Play Now
        </button>
      </div>
    </header>
  );
};

export default Header;
import React, { useState, useEffect } from 'react';

const Loader = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const nextProgress = prev + Math.floor(Math.random() * 10) + 5;
        if (nextProgress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsFading(true);
            setTimeout(() => {
              if (onLoadingComplete) onLoadingComplete();
            }, 700); // Tailwind duration-700 match karne ke liye
          }, 300);
          return 100;
        }
        return nextProgress;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <div 
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0d0d0d] transition-opacity duration-700 ${
        isFading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Brand Logo / Title */}
      <div className="mb-8 text-center animate-pulse">
        <h1 
          className="text-4xl md:text-5xl font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-green-300 to-amber-500" 
          style={{ fontFamily: 'cursive' }}
        >
          Terpy Labs
        </h1>
        <p className="text-xs text-gray-400 mt-2 tracking-widest uppercase">Infusing Terpenes...</p>
      </div>

      {/* Progress Bar Container */}
      <div className="w-64 md:w-80 h-3 bg-gray-800 rounded-full overflow-hidden p-0.5 border border-gray-700 shadow-inner">
        <div 
          id="loader-bar" 
          className="h-full bg-gradient-to-r from-amber-500 via-green-400 to-amber-300 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      
      {/* Percentage Text */}
      <span className="text-xs text-gray-400 mt-3 font-mono">{progress}%</span>
    </div>
  );
};

export default Loader;
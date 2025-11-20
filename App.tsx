import React, { useState } from 'react';
import ClockPane from './components/ClockPane';
import TimerPane from './components/TimerPane';
import SearchOverlay from './components/SearchOverlay';

const App: React.FC = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="h-screen w-screen bg-black overflow-hidden flex flex-col md:flex-row relative">
      {/* Overlay */}
      <SearchOverlay 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
      />

      {/* Search Trigger Button - Sticky & Minimal */}
      <button
        onClick={() => setIsSearchOpen(true)}
        className="absolute z-20 top-6 right-6 md:top-8 md:right-8 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white transition-all duration-300 group"
        aria-label="Search nearby"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="20" 
          height="20" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className="group-hover:scale-110 transition-transform"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
      </button>

      {/* Top/Left Partition: Clock */}
      <div className="flex-1 flex items-center justify-center border-b border-white/10 md:border-b-0 md:border-r md:border-white/10 bg-black">
        <ClockPane />
      </div>

      {/* Bottom/Right Partition: Timer */}
      <div className="flex-1 flex items-center justify-center bg-zinc-900">
        <TimerPane />
      </div>

      {/* Footer Attribution (Very subtle) */}
      <div className="absolute bottom-2 left-0 w-full text-center text-[10px] text-white/10 pointer-events-none font-mono">
        ZEN MODE ACTIVATED
      </div>
    </div>
  );
};

export default App;
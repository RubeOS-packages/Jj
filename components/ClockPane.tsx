import React, { useState, useEffect } from 'react';

const ClockPane: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  };
  
  const formatSeconds = (date: Date) => {
    return date.getSeconds().toString().padStart(2, '0');
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
  };

  return (
    <div className="h-full w-full flex flex-col items-center justify-center p-8 select-none">
      <div className="flex flex-col items-center">
        <div className="flex items-baseline">
          <span className="text-[20vw] md:text-[12vw] leading-none font-bold text-white tracking-tighter">
            {formatTime(time)}
          </span>
          <span className="text-[4vw] md:text-[2vw] font-mono text-white/60 ml-2 md:ml-4 w-12">
            {formatSeconds(time)}
          </span>
        </div>
        <div className="mt-4 text-white/40 font-light text-sm md:text-xl tracking-widest uppercase">
          {formatDate(time)}
        </div>
      </div>
    </div>
  );
};

export default ClockPane;
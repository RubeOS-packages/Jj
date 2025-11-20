import React, { useState, useEffect, useRef, useCallback } from 'react';
import { TimerState } from '../types';

const TimerPane: React.FC = () => {
  // Timer duration in seconds (default 5 minutes for demo)
  const [duration, setDuration] = useState(300);
  const [timeLeft, setTimeLeft] = useState(300);
  const [state, setState] = useState<TimerState>(TimerState.IDLE);
  const intervalRef = useRef<number | null>(null);

  const clearTimerInterval = () => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    if (state === TimerState.RUNNING && timeLeft > 0) {
      intervalRef.current = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearTimerInterval();
            setState(TimerState.FINISHED);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearTimerInterval();
    }

    return () => clearTimerInterval();
  }, [state, timeLeft]);

  const toggleTimer = useCallback(() => {
    if (state === TimerState.IDLE || state === TimerState.PAUSED) {
      setState(TimerState.RUNNING);
    } else if (state === TimerState.RUNNING) {
      setState(TimerState.PAUSED);
    } else if (state === TimerState.FINISHED) {
      // Reset on click if finished
      setTimeLeft(duration);
      setState(TimerState.IDLE);
    }
  }, [state, duration]);

  const resetTimer = useCallback((e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent toggling
    clearTimerInterval();
    setTimeLeft(duration);
    setState(TimerState.IDLE);
  }, [duration]);

  const adjustTime = useCallback((amount: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (state !== TimerState.RUNNING) {
      setDuration(prev => {
        const next = Math.max(60, prev + amount);
        setTimeLeft(next);
        return next;
      });
    }
  }, [state]);

  const formatTimeDisplay = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Progress bar calculation
  const progress = duration > 0 ? (timeLeft / duration) * 100 : 0;

  return (
    <div 
      className={`h-full w-full flex flex-col items-center justify-center relative select-none cursor-pointer transition-colors duration-500 ${
        state === TimerState.FINISHED ? 'bg-white text-black' : 'bg-transparent text-white'
      }`}
      onClick={toggleTimer}
    >
      {/* Background Progress Bar (Visual Indicator) */}
      {state !== TimerState.IDLE && state !== TimerState.FINISHED && (
        <div className="absolute bottom-0 left-0 h-1 md:h-2 bg-white/20 w-full">
          <div 
            className="h-full bg-white transition-all duration-1000 ease-linear" 
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* Time Display */}
      <div className={`text-[25vw] md:text-[14vw] leading-none font-mono font-bold tracking-tighter tabular-nums transition-opacity ${
        state === TimerState.PAUSED ? 'opacity-50' : 'opacity-100'
      }`}>
        {formatTimeDisplay(timeLeft)}
      </div>

      {/* Controls - Hidden until hover/needed or very minimal */}
      <div className="absolute bottom-8 md:bottom-12 flex space-x-12 items-center">
         {state !== TimerState.RUNNING && (
            <>
             <button 
              onClick={(e) => adjustTime(-60, e)}
              className={`p-4 rounded-full hover:bg-white/10 active:bg-white/20 transition-colors ${state === TimerState.FINISHED ? 'hover:bg-black/10 text-black/50' : 'text-white/50'}`}
              aria-label="Decrease time"
             >
               <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
             </button>

             <button 
               onClick={resetTimer}
               className={`font-light tracking-widest uppercase text-sm px-6 py-2 border rounded-full transition-all ${
                 state === TimerState.FINISHED 
                   ? 'border-black/20 text-black hover:border-black' 
                   : 'border-white/20 text-white hover:border-white hover:bg-white/5'
               }`}
             >
               {state === TimerState.FINISHED ? 'RESTART' : 'RESET'}
             </button>

             <button 
              onClick={(e) => adjustTime(60, e)}
              className={`p-4 rounded-full hover:bg-white/10 active:bg-white/20 transition-colors ${state === TimerState.FINISHED ? 'hover:bg-black/10 text-black/50' : 'text-white/50'}`}
              aria-label="Increase time"
             >
               <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
             </button>
            </>
         )}
         
         {state === TimerState.RUNNING && (
           <div className="text-sm font-light tracking-[0.2em] animate-pulse text-white/50">
             TAP TO PAUSE
           </div>
         )}
      </div>
    </div>
  );
};

export default TimerPane;
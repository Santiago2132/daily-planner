import { useState, useEffect } from 'react';

export interface PomodoroState {
  isActive: boolean;
  isPaused: boolean;
  minutes: number;
  seconds: number;
  type: 'work' | 'shortBreak' | 'longBreak';
  cycle: number;
}

export function usePomodoro() {
  const [state, setState] = useState<PomodoroState>({
    isActive: false,
    isPaused: false,
    minutes: 25,
    seconds: 0,
    type: 'work',
    cycle: 1
  });

  useEffect(() => {
    let interval: any;
    
    if (state.isActive && !state.isPaused) {
      interval = setInterval(() => {
        setState(prev => {
          if (prev.seconds === 0) {
            if (prev.minutes === 0) {
              // Timer finished
              const nextType = prev.type === 'work' 
                ? (prev.cycle % 4 === 0 ? 'longBreak' : 'shortBreak')
                : 'work';
              
              const nextCycle = prev.type === 'shortBreak' || prev.type === 'longBreak' 
                ? prev.cycle + 1 
                : prev.cycle;

              const nextMinutes = nextType === 'work' ? 25 
                : nextType === 'shortBreak' ? 5 
                : 15;

              return {
                ...prev,
                isActive: false,
                minutes: nextMinutes,
                seconds: 0,
                type: nextType,
                cycle: nextCycle
              };
            }
            return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
          }
          return { ...prev, seconds: prev.seconds - 1 };
        });
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [state.isActive, state.isPaused]);

  const start = () => setState(prev => ({ ...prev, isActive: true, isPaused: false }));
  const pause = () => setState(prev => ({ ...prev, isPaused: true }));
  const reset = () => setState(prev => ({ 
    ...prev, 
    isActive: false, 
    isPaused: false, 
    minutes: 25, 
    seconds: 0,
    type: 'work'
  }));

  const formatTime = () => {
    const m = state.minutes.toString().padStart(2, '0');
    const s = state.seconds.toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return {
    state,
    start,
    pause,
    reset,
    formatTime
  };
}
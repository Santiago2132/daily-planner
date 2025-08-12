import React, { useState, useEffect } from 'react';
import styles from './Clock.module.css';

interface ClockProps {
  pomodoroTime?: string;
  showPomodoro?: boolean;
}

export const Clock: React.FC<ClockProps> = ({ pomodoroTime, showPomodoro }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeString = time.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit'
  });

  const dateString = time.toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className={styles.clockWidget}>
      <div className={styles.clockDisplay}>
        {showPomodoro && pomodoroTime ? pomodoroTime : timeString}
      </div>
      <div className={styles.clockDate}>
        {showPomodoro ? 'Pomodoro Timer' : dateString}
      </div>
    </div>
  );
};
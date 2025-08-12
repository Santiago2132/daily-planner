import React from 'react';
import { Plus, Play, Pause, Square } from 'lucide-react';
import type { PomodoroState } from '../../types';
import styles from './FloatingWidgets.module.css';

interface FloatingWidgetsProps {
  onAddTodo: () => void;
  pomodoroState: PomodoroState;
  onPomodoroStart: () => void;
  onPomodoroPause: () => void;
  onPomodoroReset: () => void;
}

export const FloatingWidgets: React.FC<FloatingWidgetsProps> = ({
  onAddTodo,
  pomodoroState,
  onPomodoroStart,
  onPomodoroPause,
  onPomodoroReset
}) => {
  const handlePomodoroClick = () => {
    if (pomodoroState.isActive && !pomodoroState.isPaused) {
      onPomodoroPause();
    } else {
      onPomodoroStart();
    }
  };

  return (
    <div className={styles.floatingWidgets}>
      <div 
        className={styles.floatingBtn}
        onClick={onAddTodo}
        title="Tarea rápida"
      >
        <Plus size={24} />
      </div>
      
      <div 
        className={`${styles.floatingBtn} ${pomodoroState.isActive ? styles.active : ''}`}
        onClick={handlePomodoroClick}
        title="Pomodoro Timer"
      >
        {pomodoroState.isActive && !pomodoroState.isPaused ? 
          <Pause size={20} /> : <Play size={20} />}
      </div>
      
      {pomodoroState.isActive && (
        <div 
          className={styles.floatingBtn}
          onClick={onPomodoroReset}
          title="Reset Pomodoro"
        >
          <Square size={18} />
        </div>
      )}
    </div>
  );
};
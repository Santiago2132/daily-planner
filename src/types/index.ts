export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  planned: boolean;
  createdAt: string;
  category?: string;
  priority?: 'low' | 'medium' | 'high';
}

export interface AppSettings {
  theme: 'light' | 'dark' | 'auto';
  focusMode: boolean;
  pomodoroTime: number;
  shortBreak: number;
  longBreak: number;
  notifications: boolean;
}

export type FilterType = 'all' | 'planned' | 'unplanned' | 'completed';

export type SidebarMode = 'planner' | 'focus' | 'analytics' | 'settings';

export interface PomodoroState {
  isActive: boolean;
  isPaused: boolean;
  minutes: number;
  seconds: number;
  type: 'work' | 'shortBreak' | 'longBreak';
  cycle: number;
}
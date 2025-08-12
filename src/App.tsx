import React, { useState } from 'react';
import { Layout } from './components/Layout/Layout';
import { Clock } from './components/Clock/Clock';
import { TodoList } from './components/TodoList/TodoList';
import { Calendar } from './components/Calendar/Calendar';
import { Notes } from './components/Notes/Notes';
import { FloatingWidgets } from './components/FloatingWidgets/FloatingWidgets';
import { useTodos } from './hooks/useTodos';
import { usePomodoro } from './hooks/usePomodoro';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { SidebarMode, FilterType } from './types';
import { STORAGE_KEYS } from './utils/storage';
import styles from './App.module.css';

function App() {
  const [activeMode, setActiveMode] = useState<SidebarMode>('planner');
  const [currentFilter, setCurrentFilter] = useState<FilterType>('all');
  const [isFocusMode, setIsFocusMode] = useLocalStorage(STORAGE_KEYS.FOCUS_MODE, false);

  const { 
    todos, 
    addTodo, 
    toggleTodo, 
    deleteTodo, 
    getFilteredTodos, 
    getCounts 
  } = useTodos();

  const pomodoro = usePomodoro();

  const filteredTodos = getFilteredTodos(currentFilter);
  const counts = getCounts();

  const handleModeChange = (mode: SidebarMode) => {
    setActiveMode(mode);
  };

  const handleAddWidget = (type: string) => {
    console.log(`Adding widget: ${type}`);
    // Implement widget addition logic here
  };

  const handleQuickTodo = () => {
    const text = window.prompt('Nueva tarea rápida:');
    if (text?.trim()) {
      addTodo(text.trim());
    }
  };

  const toggleFocusMode = () => {
    setIsFocusMode(!isFocusMode);
  };

  return (
    <Layout
      activeMode={activeMode}
      isFocusMode={isFocusMode}
      onModeChange={handleModeChange}
      onAddWidget={handleAddWidget}
    >
      <section className={styles.plannerSection}>
        <header className={styles.header}>
          <h1>Daily Planner</h1>
          <button className={styles.modeToggle} onClick={toggleFocusMode}>
            {isFocusMode ? 'Modo Concentración' : 'Modo Normal'}
          </button>
        </header>

        <Calendar />
      </section>

      <aside className={styles.sidebarContent}>
        <Clock 
          pomodoroTime={pomodoro.formatTime()}
          showPomodoro={pomodoro.state.isActive}
        />

        <TodoList
          todos={todos}
          filteredTodos={filteredTodos}
          currentFilter={currentFilter}
          counts={counts}
          onAddTodo={addTodo}
          onToggleTodo={toggleTodo}
          onDeleteTodo={deleteTodo}
          onFilterChange={setCurrentFilter}
        />

        <Notes />
      </aside>

      <FloatingWidgets
        onAddTodo={handleQuickTodo}
        pomodoroState={pomodoro.state}
        onPomodoroStart={pomodoro.start}
        onPomodoroPause={pomodoro.pause}
        onPomodoroReset={pomodoro.reset}
      />
    </Layout>
  );
}

export default App;